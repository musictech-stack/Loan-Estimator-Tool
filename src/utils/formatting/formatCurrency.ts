const usdFormatter = new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 0,
});

/** Formats a dollar amount as whole-dollar USD; non-finite values show as $0. */
export function formatCurrency(amount: number): string {
    return usdFormatter.format(Number.isFinite(amount) ? amount : 0);
}
