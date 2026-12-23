import { isUnit, toInr, type Financials, type Unit } from './finance'

export interface SourceRef {
  row: number // One-based position in the original array, even for repeated IDs.
  id: string | null
}

export interface Finding {
  code: 'invalid' | 'date-format' | 'out-of-order' | 'duplicate' | 'conflict'
      | 'revision' | 'missing-year' | 'mixed-units' | 'suspect-unit' | 'loan-sequence'
      | 'opening-period' | 'year-range'
  certainty: 'confirmed' | 'suspected'
  sources: SourceRef[]
  explanation: string
  handling: string
}

export function finding(code: Finding['code'], refs: SourceRef[], explanation: string,
  handling: string, certainty: Finding['certainty'] = 'confirmed'): Finding {
  return { code, certainty, sources: refs.map(({ row, id }) => ({ row, id })), explanation, handling }
}

interface Base {
  row: number
  id: string
  filed: string | null
  raw: Readonly<Record<string, unknown>>
}

export type Account = Base & Financials & {
  form: 'Accounts'
  year: number
  unit: Unit | null
  revised: boolean
}
export type Loan = Base & {
  form: 'Loan repaid' | 'Loan registered'
  lender: string
  amountInr: number
}
export type Filing = Account | Loan | (Base & (
  | { form: 'Annual return'; year: number; shareholders: number }
  | { form: 'Incorporation'; directors: string[]; capitalInr: number }
  | { form: 'Share allotment'; shares: number; raisedInr: number }
  | { form: 'Director joined' | 'Director left'; name: string }
))

export function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value)
}
export function isText(value: unknown): value is string {
  return typeof value === 'string' && value.trim().length > 0
}

export function parseDate(value: unknown): string | null {
  if (typeof value !== 'string') return null
  const iso = value.replace(/^(\d{2})\/(\d{2})\/(\d{4})$/, '$3-$2-$1')
  if (!/^[1-9]\d{3}-\d{2}-\d{2}$/.test(iso)) return null
  const date = new Date(iso + 'T00:00:00Z')
  return Number.isFinite(date.getTime()) && date.toISOString().slice(0, 10) === iso ? iso : null
}

export function yearLabel(start: number) {
  return String(start) + '-' + String(start + 1).slice(-2)
}

export function parseYear(value: unknown): number | null {
  if (typeof value !== 'string' || !/^[1-9]\d{3}-\d{2}$/.test(value)) return null
  const start = Number(value.slice(0, 4))
  return yearLabel(start) === value ? start : null
}

function count(value: unknown): value is number {
  return typeof value === 'number' && Number.isSafeInteger(value) && value >= 0
}

export function normalizeFiling(raw: unknown, row: number, issues: Finding[]): Filing | null {
  const id = isRecord(raw) && isText(raw.id) ? raw.id.trim() : null
  const ref = { id, row }
  function invalid(reason: string, action = 'Keep the raw row outside the normalized list.') {
    issues.push(finding('invalid', [ref], reason, action))
    return null
  }
  if (!id || !isRecord(raw)) return invalid('Expected a record with a nonblank filing ID.')
  const filed = parseDate(raw.filed)
  if (!filed) invalid('Missing or invalid filing date.', 'Keep undated and do not use for revision precedence.')
  else if (filed !== raw.filed) issues.push(finding('date-format', [ref],
    'The filing uses a day-first date.', 'Use ' + filed + ' for sorting and preserve the original.'))

  const base = { id, row, filed, raw }
  const { form } = raw
  if (form === 'Accounts' || form === 'Annual return') {
    const year = parseYear(raw.financial_year)
    if (year === null) return invalid('Invalid financial year. A filing date cannot replace it.')
    if (form === 'Annual return') {
      return count(raw.shareholders) ? { ...base, form, year, shareholders: raw.shareholders }
        : invalid('Invalid shareholder count.')
    }

    const unit = isUnit(raw.unit) ? raw.unit : null
    const revenueInr = toInr(raw.revenue, unit)
    const profitInr = toInr(raw.profit, unit)
    if (!unit) invalid('Unknown monetary unit.', 'Withhold both INR amounts.')
    else {
      if (revenueInr === null) invalid('Missing, invalid or unsafe revenue.', 'Leave revenue and margin unavailable.')
      if (profitInr === null) invalid('Missing, invalid or unsafe profit.', 'Leave profit and margin unavailable.')
      if (revenueInr !== null && revenueInr < 0) invalid('Negative revenue.', 'Keep the sign and withhold ratios.')
    }
    const revised = isText(raw.note) && raw.note.trim().toLowerCase() === 'revised'
    return { ...base, form, year, unit, revenueInr, profitInr, revised }
  }

  switch (form) {
    case 'Incorporation': {
      const capitalInr = toInr(raw.capital_inr, 'rupees')
      if (capitalInr === null || capitalInr < 0 || !Array.isArray(raw.directors)
        || !raw.directors.every(isText)) return invalid('Invalid capital or director list.')
      return { ...base, form, capitalInr, directors: raw.directors }
    }
    case 'Share allotment': {
      const raisedInr = toInr(raw.raised_inr, 'rupees')
      if (!count(raw.shares) || raisedInr === null || raisedInr < 0) return invalid('Invalid share allotment.')
      return { ...base, form, raisedInr, shares: raw.shares }
    }
    case 'Director joined':
    case 'Director left':
      return isText(raw.name) ? { ...base, form, name: raw.name.trim() } : invalid('Missing director name.')
    case 'Loan registered':
    case 'Loan repaid': {
      const amountInr = toInr(raw.amount_inr, 'rupees')
      if (!isText(raw.lender) || amountInr === null || amountInr <= 0) return invalid('Invalid lender or amount.')
      return { ...base, form, lender: raw.lender.trim(), amountInr }
    }
    default: return invalid('Unrecognized filing form.')
  }
}
