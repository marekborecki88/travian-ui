/** Format integer with thin/non-breaking space grouping: 48250 -> "48 250" */
export function formatNumber(value: number): string {
  const sign = value < 0 ? '-' : '';
  const abs = Math.abs(Math.round(value));
  const formatted = String(abs).replace(/\B(?=(\d{3})+(?!\d))/g, '\u00A0');
  return `${sign}${formatted}`;
}

export function formatRate(value: number): string {
  const sign = value > 0 ? '+' : '';
  return `${sign}${formatNumber(value)}/h`;
}
