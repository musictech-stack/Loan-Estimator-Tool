import { MONTHS_IN_YEAR } from '../../constants/loan';

/** Formats a number of months as "X yrs Y mos". */
export function formatLoanDuration(totalMonths: number): string {
    const years = Math.floor(totalMonths / MONTHS_IN_YEAR);
    const months = totalMonths % MONTHS_IN_YEAR;

    return `${years} yrs ${months} mos`;
}
