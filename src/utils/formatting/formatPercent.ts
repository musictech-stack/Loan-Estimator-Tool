/** Formats a percentage value, trimming trailing zeros (6.5 -> "6.5%"). */
export function formatPercent(value: number): string {
    return `${Number.isFinite(value) ? Number(value.toFixed(2)) : 0}%`;
}
