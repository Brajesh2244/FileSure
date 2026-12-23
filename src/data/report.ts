import { changes, profitMargin, type Financials } from './finance'
import {
  finding, isRecord, isText, normalizeFiling, yearLabel,
  type Account, type Filing, type Finding, type Loan, type SourceRef,
} from './filings'

export interface FinancialYear extends Financials {
  financialYear: string
  status: 'reported' | 'missing' | 'conflict'
  selected: Account | null
  candidates: Account[]
  marginPct: number | null
  unitNeedsReview: boolean
  comparison: 'first' | 'gap' | 'conflict' | 'suspect-unit' | 'opening-period' | 'adjacent'
  yoy: ReturnType<typeof changes> | null
}

function byFilingDate(a: Filing, b: Filing) {
  return (a.filed ?? '').localeCompare(b.filed ?? '') || a.row - b.row
}

// Compare every original field, allowing only equivalent date representations.
// Unknown fields are retained. Differing payloads sharing an ID are not merged.
function signature(row: Filing) {
  const data = { ...row.raw, filed: row.filed ?? row.raw.filed }
  return JSON.stringify(Object.entries(data).sort(([a], [b]) => a.localeCompare(b)))
}

function selectAccount(accounts: Account[], conflicts: Set<string>, findings: Finding[]) {
  if (!accounts.length || accounts.some(a => conflicts.has(a.id))) return null
  if (accounts.length === 1) return accounts[0]

  const latest = accounts[accounts.length - 1]
  if (latest.revised && latest.filed && accounts.every(a => a.filed)
    && latest.filed !== accounts[accounts.length - 2].filed) {
    findings.push(finding('revision', accounts,
      'Multiple statements cover ' + yearLabel(latest.year) + '.',
      'Use the later explicitly revised ' + latest.id + ' and retain earlier statements for comparison.'))
    return latest
  }
  findings.push(finding('conflict', accounts, 'No unambiguous later revision for this year.',
    'Withhold contested results instead of summing statements or choosing by file order.'))
  return null
}

// Flag an isolated change of scale, not simply a decline. A 100-fold lakh/crore
// switch must bring both revenue and profit near both adjacent observations.
function suspectUnit(before: Account, current: Account, after: Account) {
  if (current.unit !== 'lakhs' && current.unit !== 'crores') return false
  const alternative = current.unit === 'lakhs' ? 'crores' : 'lakhs'
  if (before.unit !== alternative && after.unit !== alternative) return false
  const factor = current.unit === 'lakhs' ? 100 : 0.01
  return [before, after].every(neighbor =>
    (['revenueInr', 'profitInr'] as const).every(key => {
      const value = current[key]
      const reference = neighbor[key]
      if (value === null || !reference) return false
      const ratio = (value * factor) / reference
      return ratio >= 0.5 && ratio <= 2
    }))
}

function buildYears(filings: Filing[], conflicts: Set<string>, findings: Finding[]) {
  const accounts = filings.filter((f): f is Account => f.form === 'Accounts').sort(byFilingDate)
  const groups = new Map<number, Account[]>()
  for (const entry of accounts) {
    const list = groups.get(entry.year) ?? []
    list.push(entry)
    groups.set(entry.year, list)
  }
  const years: FinancialYear[] = []
  if (!groups.size) return years

  const units = new Set(accounts.map(a => a.unit).filter(Boolean))
  if (units.size > 1) findings.push(finding('mixed-units', accounts,
    'The statements use different scales: ' + [...units].join(', ') + '.',
    'Compare amounts only after converting both fields to INR.'))

  const starts = [...groups.keys()].sort((a, b) => a - b)
  const first = starts[0]
  const last = starts[starts.length - 1]
  // Avoid inventing thousands of placeholders for an implausible range.
  const sparse = last - first > 100
  if (sparse) findings.push(finding('year-range', accounts, 'The reporting span exceeds 100 years.',
    'Retain supplied years only. Never compare nonadjacent observations.'))
  const slots = sparse ? starts : Array.from({ length: last - first + 1 }, (_, i) => first + i)
  for (const start of slots) {
    const candidates = groups.get(start) ?? []
    const selected = selectAccount(candidates, conflicts, findings)
    years.push({
      financialYear: yearLabel(start), candidates, selected,
      status: selected ? 'reported' : candidates.length ? 'conflict' : 'missing',
      revenueInr: selected?.revenueInr ?? null,
      profitInr: selected?.profitInr ?? null,
      marginPct: selected ? profitMargin(selected) : null,
      unitNeedsReview: false, comparison: 'first', yoy: null,
    })
  }

  for (const [i, year] of years.entries()) {
    const before = years[i - 1]?.selected
    const current = year.selected
    const after = years[i + 1]?.selected
    if (year.status === 'missing') {
      // A missing year has no ID of its own. Cite the neighboring statements.
      const next = starts.findIndex(start => start > slots[i])
      const evidence = [starts[next - 1], starts[next]].flatMap(start => groups.get(start) ?? [])
      findings.push(finding('missing-year', evidence,
        'No accounts supplied for FY ' + year.financialYear + '.',
        'Leave a gap and withhold comparisons across it. No zero is inferred.'))
    }
    if (before && current && after && before.year + 1 === current.year && current.year + 1 === after.year
      && suspectUnit(before, current, after)) {
      year.unitNeedsReview = true
      findings.push(finding('suspect-unit', [before, current, after],
        current.id + ' reports ' + current.raw.revenue + ' revenue and ' + current.raw.profit +
        ' profit in ' + current.unit + '. Both diverge sharply from their neighbors. A unit error is possible.',
        'Keep the declared amounts and suppress both adjacent comparisons pending confirmation.', 'suspected'))
    }
  }

  const incorporation = filings.find(f => f.form === 'Incorporation' && f.filed && !conflicts.has(f.id))
  const opening = incorporation?.filed && incorporation.filed > first + '-04-01'
    && incorporation.filed <= (first + 1) + '-03-31'
  if (incorporation && opening) findings.push(finding('opening-period', [incorporation, ...years[0].candidates],
    'Incorporation was filed during the first reported FY. Its duration is unknown.',
    'Qualify the opening comparison and do not annualize it.', 'suspected'))

  for (let i = 1; i < years.length; i++) {
    const previous = years[i - 1]
    const current = years[i]
    if (current.status === 'conflict' || previous.status === 'conflict') current.comparison = 'conflict'
    else if (!current.selected || !previous.selected || slots[i] !== slots[i - 1] + 1) current.comparison = 'gap'
    else if (current.unitNeedsReview || previous.unitNeedsReview) current.comparison = 'suspect-unit'
    else {
      current.comparison = opening && i === 1 ? 'opening-period' : 'adjacent'
      current.yoy = changes(previous, current)
    }
  }
  return years
}

function checkLoans(timeline: Filing[], findings: Finding[]) {
  const repayments = new Map<string, Loan>()
  for (const f of timeline) {
    if (!f.filed || (f.form !== 'Loan repaid' && f.form !== 'Loan registered')) continue
    const key = f.lender.toLowerCase() + ':' + f.amountInr
    if (f.form === 'Loan repaid') {
      repayments.set(key, f)
      continue
    }
    const earlier = repayments.get(key)
    if (earlier?.filed && earlier.filed < f.filed) {
      const days = (Date.parse(f.filed) - Date.parse(earlier.filed)) / 86400000
      findings.push(finding('loan-sequence', [earlier, f],
        'A repayment was filed ' + days + ' days before a registration with the same lender and amount.',
        'Show both dates separately. Matching fields cannot establish loan identity or an outstanding balance.'))
    }
  }
}

export function processFilings(input: unknown) {
  if (!isRecord(input) || !Array.isArray(input.filings)) {
    throw new TypeError('Expected an object with a filings array.')
  }
  const records: readonly unknown[] = input.filings
  const findings: Finding[] = []
  const company = isText(input.company) ? input.company.trim() : null
  if (!company) findings.push(finding('invalid', [], 'Missing company name.', 'Do not infer a name.'))

  const normalized: Filing[] = []
  const refs = new Map<string, SourceRef[]>()
  const distinct = new Map<string, Filing>()
  const conflicts = new Set<string>()
  let prior: Filing | undefined

  records.forEach((raw, index) => {
    const row = index + 1
    const f = normalizeFiling(raw, row, findings)
    if (isRecord(raw) && isText(raw.id)) {
      const id = raw.id.trim()
      const group = refs.get(id) ?? []
      group.push({ id, row })
      refs.set(id, group)
      if (!f) conflicts.add(id)
    }
    if (!f) return
    normalized.push(f)
    if (f.filed) {
      if (prior?.filed && prior.filed > f.filed) findings.push(finding('out-of-order', [prior, f],
        'Source order reverses filing dates.', 'Sort a separate timeline and preserve original positions.'))
      prior = f
    }
    const first = distinct.get(f.id)
    if (!first) distinct.set(f.id, f)
    else if (signature(first) !== signature(f)) conflicts.add(f.id)
  })

  for (const [id, sources] of refs) {
    if (sources.length < 2) continue
    findings.push(conflicts.has(id)
      ? finding('conflict', sources, 'Repeated ID with inconsistent or invalid evidence.',
        'Preserve every row and withhold results involving the contested ID.')
      : finding('duplicate', sources, 'Repeated ID with equivalent fields after date normalization.',
        'Count once and retain every original row.'))
  }

  const canonical = [...distinct.values()].filter(f => !conflicts.has(f.id))
  const timeline = canonical.filter(f => f.filed !== null).sort(byFilingDate)
  const undated = canonical.filter(f => f.filed === null)
  checkLoans(timeline, findings)
  const candidates = normalized.filter(f => conflicts.has(f.id) || distinct.get(f.id) === f)
  const years = buildYears(candidates, conflicts, findings)

  return {
    company, records, normalized, timeline, undated, findings, years,
    originalCount: records.length,
    uniqueIdCount: refs.size,
    reportedYears: years.filter(y => y.status === 'reported').length,
    totalYears: years.length,
    latest: years.at(-1) ?? null,
  }
}

export function parseFilings(json: string) {
  return processFilings(JSON.parse(json))
}
