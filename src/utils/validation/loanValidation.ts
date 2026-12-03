import { MONTHS_IN_YEAR } from '../../constants/loan';
import type { LoanInput } from '../../types/loan';
import { getLoanTermMonths } from '../loan/amortizationMath';
import { isValidIsoDate } from '../date/dateUtils';
import { toCents } from '../money';
import {
    assertFiniteNonNegative,
    assertNonNegativeInteger,
    assertPositiveInteger,
} from './validation';

function validateAmortizationMonths(months: number): void {
    if (
        !Number.isSafeInteger(months) ||
        months < 0 ||
        months >= MONTHS_IN_YEAR
    ) {
        throw new Error(
            `Amortization months must be between 0 and ${MONTHS_IN_YEAR - 1}`
        );
    }
}

/**
 * Validates everything the simulation needs besides the down payment,
 * which `calculateNetPrincipal` validates itself.
 *
 * @throws {Error} Describing the first invalid field.
 */
export function validateLoanInput(input: LoanInput): void {
    assertNonNegativeInteger(input.amortizationYears, 'Amortization years');
    validateAmortizationMonths(input.amortizationMonths);

    assertFiniteNonNegative(input.annualInterestRate, 'Annual interest rate');
    assertFiniteNonNegative(input.extraYearlyPayment, 'Extra yearly payment');
    assertFiniteNonNegative(
        input.annualIncreasePercent,
        'Annual increase percentage'
    );

    if (input.paymentFrequency !== 'MONTHLY') {
        throw new Error(
            'Currently, only monthly payment frequency is supported'
        );
    }

    if (!isValidIsoDate(input.startDate)) {
        throw new Error('Start date must be a valid date in YYYY-MM-DD format');
    }

    assertPositiveInteger(
        getLoanTermMonths(input.amortizationYears, input.amortizationMonths),
        'Loan term in months'
    );

    // Guards against amounts too large to track in integer cents.
    toCents(input.extraYearlyPayment);
}
