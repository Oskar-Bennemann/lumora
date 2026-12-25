/** Zahl in deutscher Schreibweise mit echtem Minuszeichen. */
export const de = (x: number, digits = 2) => {
  const v = Math.abs(x) < 0.5 * 10 ** -digits ? 0 : x
  return v.toLocaleString('de-DE', { maximumFractionDigits: digits, minimumFractionDigits: 0 }).replace('-', '−')
}
