import { describe, expect, it } from 'vitest'
import { changes, profitMargin, toInr } from './finance'
import { parseDate, parseYear } from './filings'
import { parseFilings, processFilings } from './report'
import { loadCompanyReport } from './source'

const report = loadCompanyReport()
const run = (...filings: unknown[]) => processFilings({ company: 'Example', filings })
const account = {
  id: 'A', form: 'Accounts', filed: '2024-09-05', financial_year: '2023-24',
  unit: 'rupees', revenue: 100, profit: 20,
}

describe('original filings and independently verified worksheet', () => {
  it('reconciles coverage and the latest results', () => {
    expect(report).toMatchObject({
      originalCount: 19, uniqueIdCount: 18, reportedYears: 8, totalYears: 9,
      latest: { financialYear: '2024-25', revenueInr: 112460000, profitInr: 10230000, marginPct: 9.10 },
    })
    expect(report.findings.filter(f => f.code === 'invalid')).toEqual([])
    expect(report.years.map(y => [y.selected?.id, y.revenueInr, y.profitInr, y.marginPct])).toEqual([
      ['S1014', 1840000, -310000, -16.85],
      ['S1042', 9640000, 410000, 4.25],
      ['S1081', 21470000, 1820000, 8.48],
      ['S1129', 19830000, -2260000, -11.40],
      [undefined, null, null, null],
      ['S1171', 41290000, 2980000, 7.22],
      ['S1204', 63800000, 5400000, 8.46],
      ['S1239', 891000, 77000, 8.64],
      ['S1266', 112460000, 10230000, 9.10],
    ])
  })

  it('preserves both duplicate source rows and counts only one normalized observation', () => {
    expect(report.records[6]).toMatchObject({ filed: '29/10/2019' })
    expect(report.records[7]).toMatchObject({ filed: '2019-10-29' })
    expect(report.timeline.filter(f => f.id === 'S1081')).toHaveLength(1)
    expect(report.years[2].candidates).toHaveLength(1)
    expect(report.findings.find(f => f.code === 'duplicate')?.sources)
      .toEqual([{ id: 'S1081', row: 7 }, { id: 'S1081', row: 8 }])
  })

  it('orders filed dates, preserves ties, and does not assign a loan balance', () => {
    const dates = report.timeline.map(f => f.filed)
    expect(dates).toEqual([...dates].sort())
    expect(report.timeline.filter(f => f.filed === '2020-12-02').map(f => f.id)).toEqual(['S1130', 'S1131'])
    expect(report.findings.filter(f => f.code === 'out-of-order')).toHaveLength(2)
    const loan = report.findings.find(f => f.code === 'loan-sequence')
    expect(loan?.sources.map(ref => ref.id)).toEqual(['S1190', 'S1102'])
    expect(loan?.explanation).toContain('204 days')
    expect(loan?.handling).toContain('cannot establish')
  })

  it('chooses the explicit revision regardless of input order and never mutates the rows', () => {
    const reversed = Object.freeze([...report.records].reverse().map(row => Object.freeze(row)))
    const result = run(...reversed)
    expect(result.years[5].candidates.map(f => f.id)).toEqual(['S1166', 'S1171'])
    expect(result.years[5].selected?.id).toBe('S1171')
    expect(result.years.map(y => y.revenueInr)).toEqual(report.years.map(y => y.revenueInr))
    expect(result.records[0]).toMatchObject({ id: 'S1266' })
  })

  it('leaves a gap and blocks growth on either side of missing and suspect years', () => {
    expect(report.years[4]).toMatchObject({ financialYear: '2020-21', status: 'missing', yoy: null })
    expect(report.years[5].yoy).toBeNull()
    expect(report.years[7].selected?.raw).toMatchObject({ unit: 'lakhs', revenue: 8.91, profit: 0.77 })
    expect(report.years.filter(y => y.unitNeedsReview).map(y => y.selected?.id)).toEqual(['S1239'])
    expect(report.years.slice(7).every(y => y.comparison === 'suspect-unit' && y.yoy === null)).toBe(true)
    expect(report.findings.find(f => f.code === 'suspect-unit')?.certainty).toBe('suspected')
    expect(report.findings.every(f => f.sources.length && f.explanation && f.handling)).toBe(true)
  })

  it('uses signed changes and unrounded margin differences', () => {
    expect(report.years.map(y => y.yoy?.revenueGrowthPct ?? null))
      .toEqual([null, 423.91, 122.72, -7.64, null, null, 54.52, null, null])
    expect(report.years[1].comparison).toBe('opening-period')
    expect(report.years[3].yoy).toEqual({
      revenueChangeInr: -1640000, revenueGrowthPct: -7.64, profitChangeInr: -4080000, marginChangePp: -19.87,
    })
    expect(report.years[6].yoy?.marginChangePp).toBe(1.25)
  })

  it('detects a scale anomaly by values, independent of filing ID, without forcing a correction', () => {
    const points = [6, 8, 10].map((revenue, i) => ({
      ...account, id: 'test' + i, financial_year: ['2000-01', '2001-02', '2002-03'][i],
      revenue, profit: revenue / 10, unit: i === 1 ? 'lakhs' : 'crores',
    }))
    expect(run(...points).years[1].unitNeedsReview).toBe(true)
    points[1].unit = 'crores'
    expect(run(...points).years.some(y => y.unitNeedsReview)).toBe(false)
  })
})

describe('money and ratios', () => {
  it('converts decimal and exponent values to exact INR, including paise', () => {
    expect(toInr(1.23, 'rupees')).toBe(1.23)
    expect(toInr(0.29, 'lakhs')).toBe(29000)
    expect(toInr(1e-9, 'crores')).toBe(0.01)
    expect(toInr(-0.54, 'crores')).toBe(-5400000)
    expect(toInr(12, 'millions')).toBeNull()
  })

  it.each([NaN, Infinity, null, undefined, '', '3', true, 0.001, 1e20])('rejects invalid rupee value %s', value => {
    expect(toInr(value, 'rupees')).toBeNull()
  })

  it('protects direct calculation calls from non-finite and sub-paise inputs', () => {
    for (const revenueInr of [0.001, Infinity, NaN]) {
      const bad = { revenueInr, profitInr: 2 }
      expect(profitMargin(bad)).toBeNull()
      expect(changes(bad, { revenueInr: 10, profitInr: 4 }).revenueGrowthPct).toBeNull()
    }
  })

  it('rounds margin ties away from zero, preserving zero profit', () => {
    expect(profitMargin({ profitInr: -1, revenueInr: 32 })).toBe(-3.13)
    expect(profitMargin({ profitInr: 1, revenueInr: 32 })).toBe(3.13)
    expect(profitMargin({ profitInr: 0, revenueInr: 1 })).toBe(0)
  })

  it('does not divide by zero or negative revenue and keeps valid changes', () => {
    for (const revenueInr of [0, -1, null]) {
      const previous = { revenueInr, profitInr: -1.10 }
      expect(profitMargin(previous)).toBeNull()
      expect(changes(previous, { revenueInr: 3, profitInr: 0.2 }))
        .toMatchObject({ revenueGrowthPct: null, profitChangeInr: 1.3, marginChangePp: null })
    }
  })
})

describe('validation and unresolved evidence', () => {
  it('distinguishes malformed JSON, invalid shape, and an empty valid extract', () => {
    expect(() => parseFilings('{')).toThrow(SyntaxError)
    expect(() => processFilings({ filings: 'bad' })).toThrow(TypeError)
    expect(run()).toMatchObject({ originalCount: 0, reportedYears: 0, years: [], latest: null })
  })

  it('handles an excessively long raw field without changing normalized finance', () => {
    const longNote = 'x'.repeat(100_000)
    const result = run({ ...account, note: longNote })
    expect(result.records).toHaveLength(1)
    expect(result.latest).toMatchObject({ revenueInr: 100, profitInr: 20, marginPct: 20 })
    expect(result.normalized[0].raw).toMatchObject({ note: longNote })
  })

  it('accepts only calendar-valid supported dates and consecutive year labels', () => {
    expect(parseDate('29/02/2024')).toBe('2024-02-29')
    expect(parseDate('2023-02-29')).toBeNull()
    expect(parseDate('10/29/2019')).toBeNull()
    expect(parseDate('2024-01-01T00:00Z')).toBeNull()
    expect(parseYear('1999-00')).toBe(1999)
    expect(parseYear('2023-25')).toBeNull()
  })

  it('retains an undated account with a known FY while isolating invalid forms', () => {
    const result = run(null, [], { ...account, id: '  ' }, { form: 'Mystery', id: 'X' },
      { ...account, id: 'Y', financial_year: null }, { ...account, filed: 'bad' })
    expect(result.records).toHaveLength(6)
    expect(result.timeline).toHaveLength(0)
    expect(result.undated[0].id).toBe('A')
    expect(result.latest?.profitInr).toBe(20)
    const invalid = result.findings.filter(f => f.code === 'invalid')
    expect(invalid.map(f => f.sources[0].row)).toEqual([1, 2, 3, 4, 4, 5, 6])
    expect(invalid.filter(f => f.sources[0].id === 'X').map(f => f.explanation)).toEqual([
      'Missing or invalid filing date.', 'Unrecognized filing form.',
    ])
  })

  it('retains valid partners and never converts unknown units or missing fields to zero', () => {
    expect(run({ ...account, profit: null }).latest).toMatchObject({ profitInr: null, revenueInr: 100, marginPct: null })
    expect(run({ ...account, revenue: '' }).latest).toMatchObject({ revenueInr: null, profitInr: 20, marginPct: null })
    expect(run({ ...account, unit: 'unknown' }).latest).toMatchObject({ revenueInr: null, profitInr: null })
    expect(run({ ...account, revenue: 0 }).latest).toMatchObject({ revenueInr: 0, marginPct: null })
  })

  it('refuses same-ID conflicts even across periods', () => {
    const result = run(account, { ...account, profit: 21 }, { ...account, financial_year: '2024-25' })
    expect(result.years.every(y => y.status === 'conflict' && y.selected === null)).toBe(true)
    expect(result.findings.find(f => f.code === 'conflict')?.sources).toHaveLength(3)
  })

  it.each([
    { filed: '2024-12-01' },
    { filed: '2024-09-05', note: 'Revised' },
    { filed: '2024-08-01', note: 'Revised' },
    { filed: 'bad', note: 'Revised' },
  ])('does not guess revision precedence for %o', extra => {
    const result = run(account, { ...account, id: 'B', ...extra })
    expect(result.latest).toMatchObject({ status: 'conflict', revenueInr: null, selected: null })
    expect(result.latest?.candidates).toHaveLength(2)
  })

  it('references real evidence on both sides of a multi-year gap', () => {
    const result = run(account, { ...account, id: 'Z', financial_year: '2027-28' })
    const gaps = result.findings.filter(f => f.code === 'missing-year')
    expect(gaps).toHaveLength(3)
    expect(gaps.every(f => f.sources.map(s => s.id).join() === 'A,Z')).toBe(true)
    expect(result.latest?.yoy).toBeNull()
  })

  it('does not generate an unbounded sequence or compare distant years', () => {
    const result = run(account, { ...account, id: 'Z', financial_year: '9998-99' })
    expect(result.years).toHaveLength(2)
    expect(result.latest?.yoy).toBeNull()
    expect(result.findings.some(f => f.code === 'year-range')).toBe(true)
  })

  it('does not flag unrelated lenders or a normal registration followed by repayment', () => {
    const loan = { id: 'L', form: 'Loan registered', lender: 'X', amount_inr: 200, filed: '2024-04-01' }
    const repayment = { ...loan, id: 'R', form: 'Loan repaid', filed: '2024-06-01' }
    const result = run(repayment, loan, { ...loan, id: 'L2', lender: 'Y', filed: '2025-01-01' })
    expect(result.findings.some(f => f.code === 'loan-sequence')).toBe(false)
  })
})
