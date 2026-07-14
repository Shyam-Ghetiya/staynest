/** Formats a whole-number amount with thousands separators (e.g. 28499 → "28,499"). */
export function formatMoney(amount: number): string {
  return amount.toLocaleString('en-IN')
}

/** "4.95" with two decimals, matching how Airbnb prints ratings. */
export function formatRating(rating: number): string {
  return rating.toFixed(2)
}

/** Formats an amount with the given currency symbol using Indian digit grouping. */
export const money = (currency: string, n: number) => `${currency}${n.toLocaleString('en-IN')}`

/** "1 guest" / "3 guests" */
export const plural = (n: number, word: string) => `${n} ${word}${n === 1 ? '' : 's'}`
