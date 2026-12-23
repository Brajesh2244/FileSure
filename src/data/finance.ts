export type Unit = 'rupees' | 'lakhs' | 'crores'
export type Amount = number | null

export function isUnit(value: unknown): value is Unit {
  return value === 'rupees' || value === 'lakhs' || value === 'crores'
}

// Shift decimal digits before converting to integer paise. This avoids
// binary multiplication errors (e.g. 0.29 * 100) and supports 1e-9 crores.
function inPaise(value: unknown, unit: Unit = 'rupees'): bigint | null {
  if (typeof value !== 'number' || !Number.isFinite(value)) return null
  const [digits, exponent = '0'] = String(value).split('e')
  const places = { rupees: 2, lakhs: 7, crores: 9 }[unit] + Number(exponent)
  const amount = Number(digits + 'e' + places)
  return Number.isSafeInteger(amount) ? BigInt(amount) : null
}

function fromPaise(amount: bigint | null): Amount {
  if (amount === null) return null
  const rupees = Number(amount) / 100
  return inPaise(rupees) === amount ? rupees : null
}

export function toInr(value: unknown, unit: unknown): Amount {
  return isUnit(unit) ? fromPaise(inPaise(value, unit)) : null
}

export interface Financials {
  revenueInr: Amount
  profitInr: Amount
}

// Round once at the result boundary, including negative ties.
function percent(numerator: bigint, denominator: bigint): Amount {
  const magnitude = numerator < 0n ? -numerator : numerator
  const hundredths = (magnitude * 10000n + denominator / 2n) / denominator
  if (hundredths > BigInt(Number.MAX_SAFE_INTEGER)) return null
  return Number(numerator < 0n ? -hundredths : hundredths) / 100
}

export function profitMargin({ revenueInr, profitInr }: Financials): Amount {
  const revenue = inPaise(revenueInr)
  const profit = inPaise(profitInr)
  return revenue !== null && revenue > 0n && profit !== null ? percent(profit, revenue) : null
}

function difference(current: bigint | null, previous: bigint | null): Amount {
  return current === null || previous === null ? null : fromPaise(current - previous)
}

// The caller is responsible for selecting adjacent, comparable FYs.
export function changes(previous: Financials, current: Financials) {
  const r0 = inPaise(previous.revenueInr)
  const r1 = inPaise(current.revenueInr)
  const p0 = inPaise(previous.profitInr)
  const p1 = inPaise(current.profitInr)
  const comparable = r0 !== null && r0 > 0n && r1 !== null && r1 >= 0n
  return {
    revenueChangeInr: difference(r1, r0),
    revenueGrowthPct: comparable ? percent(r1 - r0, r0) : null,
    // Use a signed amount across losses and subtract unrounded margins.
    profitChangeInr: difference(p1, p0),
    marginChangePp: comparable && r1 > 0n && p0 !== null && p1 !== null
      ? percent(p1 * r0 - p0 * r1, r0 * r1) : null,
  }
}
