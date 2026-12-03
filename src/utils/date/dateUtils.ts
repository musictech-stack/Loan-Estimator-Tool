const YEAR_MONTH_PATTERN = /^\d{4}-(0[1-9]|1[0-2])$/;
const ISO_DATE_PATTERN = /^(\d{4})-(\d{2})-(\d{2})$/;

/** Returns the YYYY-MM part of a YYYY-MM-DD date. */
export function toYearMonth(isoDate: string): string {
    return isoDate.slice(0, 7);
}

/** True for real calendar dates in YYYY-MM-DD format. */
export function isValidIsoDate(value: string): boolean {
    const match = ISO_DATE_PATTERN.exec(value);

    if (!match) {
        return false;
    }

    const [year, month, day] = match.slice(1).map(Number);
    const date = new Date(Date.UTC(year, month - 1, day));

    return (
        date.getUTCFullYear() === year &&
        date.getUTCMonth() === month - 1 &&
        date.getUTCDate() === day
    );
}

/**
 * Adds months to a YYYY-MM string (offset may be negative).
 *
 * @example addMonthsToDateString('2024-06', 3); // '2024-09'
 */
export function addMonthsToDateString(
    yearMonth: string,
    monthsToAdd: number
): string {
    if (!YEAR_MONTH_PATTERN.test(yearMonth)) {
        throw new Error('Start date must be in YYYY-MM format');
    }

    if (!Number.isSafeInteger(monthsToAdd)) {
        throw new Error('Months to add must be a safe integer');
    }

    const [year, month] = yearMonth.split('-').map(Number);
    const date = new Date(year, month - 1 + monthsToAdd);

    const resultYear = String(date.getFullYear()).padStart(4, '0');
    const resultMonth = String(date.getMonth() + 1).padStart(2, '0');

    return `${resultYear}-${resultMonth}`;
}
