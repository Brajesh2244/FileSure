import type { FinancialYear } from './data/report'
import type { Filing, Finding } from './data/filings'

export const fullMoney = (amount: number | null) => amount === null ? 'Unavailable' :
  (amount < 0 ? '−' : '') + '₹' + new Intl.NumberFormat('en-IN', { maximumFractionDigits: 2 }).format(Math.abs(amount))

export function compactMoney(amount: number | null): string {
  if (amount === null) return 'Unavailable'
  const absolute = Math.abs(amount)
  if (absolute === 0) return '₹0'
  const [divisor, unit]: [number, string] = absolute >= 1e7 ? [1e7, 'Cr'] : absolute >= 1e5 ? [1e5, 'lakh'] : [1, '']
  const short = Number((absolute / divisor).toFixed(2))
  return (amount < 0 ? '−' : '') + '₹' + new Intl.NumberFormat('en-IN', { maximumFractionDigits: 2 }).format(short) + (unit ? ' ' + unit : '')
}

export const percentage = (value: number | null) => value === null ? 'Unavailable' :
  new Intl.NumberFormat('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 }).format(value) + '%'

export const dateLabel = (iso: string | null) => iso ? new Intl.DateTimeFormat('en-IN', {
  day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC',
}).format(new Date(iso + 'T00:00:00Z')) : 'Date unverified'

export const fy = (label: string) => 'FY ' + label.replace('-', '–')

export function story(years: FinancialYear[]): string {
  const reported = years.filter(y => y.status === 'reported' && y.profitInr !== null)
  if (!reported.length) return 'The available filings do not give a profit or loss figure.'
  const first = reported[0]
  const latest = reported[reported.length - 1]
  const firstText = first.profitInr! < 0
    ? `${fy(first.financialYear)} opened with a reported loss of ${compactMoney(-first.profitInr!)}.`
    : `${fy(first.financialYear)} reported a profit of ${compactMoney(first.profitInr)}.`
  const laterLoss = reported.slice(1).find(y => y.profitInr! < 0)
  const recovery = laterLoss && reported.find(y => Number(y.financialYear.slice(0, 4)) > Number(laterLoss.financialYear.slice(0, 4)) && y.profitInr! > 0)
  const gap = years.some(y => y.status === 'missing')
  const middle = laterLoss && recovery ? ` After a ${compactMoney(-laterLoss.profitInr!)} loss in ${fy(laterLoss.financialYear)}, the next available profitable accounts were ${fy(recovery.financialYear)}.` : ''
  const ending = latest !== first ? ` The latest accounts with a profit figure show ${latest.profitInr! < 0 ? 'a loss' : 'a profit'} of ${compactMoney(Math.abs(latest.profitInr!))} in ${fy(latest.financialYear)}.` : ''
  return firstText + middle + ending + (gap ? ' A missing financial year limits the trend.' : '')
}

export function eventText(filing: Filing, selected: boolean): string {
  switch (filing.form) {
    case 'Accounts': return `${fy(filing.raw.financial_year as string)} accounts show revenue ${compactMoney(filing.revenueInr)} and ${filing.profitInr !== null && filing.profitInr < 0 ? 'a loss' : 'profit'} ${compactMoney(filing.profitInr === null ? null : Math.abs(filing.profitInr))}.${filing.revised ? ' Revised statement.' : ''}${!selected ? ' An additional version is retained.' : ''}`
    case 'Annual return': return `${fy(filing.raw.financial_year as string)} annual return reports ${filing.shareholders} shareholders.`
    case 'Incorporation': return `Incorporation filed. Directors listed as ${filing.directors.join(' and ')}. Capital ${fullMoney(filing.capitalInr)}.`
    case 'Share allotment': return `${new Intl.NumberFormat('en-IN').format(filing.shares)} shares allotted, with ${compactMoney(filing.raisedInr)} raised.`
    case 'Director joined': return `${filing.name} joined as a director.`
    case 'Director left': return `${filing.name} left as a director.`
    case 'Loan registered': return `Loan registration filed for ${compactMoney(filing.amountInr)} with ${filing.lender}. Loan identity and balance are unverified.`
    case 'Loan repaid': return `Loan repayment filed for ${compactMoney(filing.amountInr)} with ${filing.lender}. Loan identity and balance are unverified.`
  }
}

export const findingTitle = (finding: Finding) => ({
  'invalid': 'Input needs review', 'date-format': 'Date format normalized', 'out-of-order': 'Filing order corrected',
  'duplicate': 'Equivalent record counted once', 'conflict': 'Conflicting records', 'revision': 'Revised accounts selected',
  'missing-year': 'Financial year missing', 'mixed-units': 'Monetary units converted', 'suspect-unit': 'Reported unit needs review',
  'loan-sequence': 'Loan filing sequence needs review', 'opening-period': 'Opening period may be shorter',
  'year-range': 'Financial year range needs review',
})[finding.code]
