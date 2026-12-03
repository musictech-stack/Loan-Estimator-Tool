
/**
 * Utility functions for loan amortization calculations.
 * Provides functions to calculate loan terms, monthly payments, and net principal after down payment.
 */
import { MAX_DOWN_PAYMENT_PERCENT, MONTHS_IN_YEAR } from '../../constants/loan';
import type { DownPaymentType } from '../../types/loan';
import { roundToCents, toCents, toDollars } from '../money';
import {
    assertFiniteNonNegative,
    assertPositiveInteger,
} from '../validation/validation';

/** Total number of monthly payments for a term given in years and months. */
export function getLoanTermMonths(years: number, months: number): number {
    return years * MONTHS_IN_YEAR + months;
}

/** Converts an annual percentage rate to a monthly decimal rate. */
export function toMonthlyRate(annualRatePercent: number): number {
    return annualRatePercent / 100 / MONTHS_IN_YEAR;
}

function validateDownPaymentInput(
    totalPrice: number,
    downPaymentType: DownPaymentType,
    downPaymentValue: number
): void {
    assertFiniteNonNegative(totalPrice, 'Total price');
    assertFiniteNonNegative(downPaymentValue, 'Down payment value');

    if (
        downPaymentType === 'PERCENTAGE' &&
        downPaymentValue > MAX_DOWN_PAYMENT_PERCENT
    ) {
        throw new Error(
            `Down payment percentage cannot exceed ${MAX_DOWN_PAYMENT_PERCENT}`
        );
    }
}

function calculateDownPaymentCents(
    totalPrice: number,
    downPaymentType: DownPaymentType,
    downPaymentValue: number
): number {
    const amount =
        downPaymentType === 'PERCENTAGE'
            ? totalPrice * (downPaymentValue / 100)
            : downPaymentValue;

    return toCents(amount);
}

/**
 * Calculates the principal remaining after the down payment, in dollars.
 *
 * @throws {Error} If any input is invalid.
 */
export function calculateNetPrincipal(
    totalPrice: number,
    downPaymentType: DownPaymentType,
    downPaymentValue: number
): number {
    validateDownPaymentInput(totalPrice, downPaymentType, downPaymentValue);

    const downPaymentCents = calculateDownPaymentCents(
        totalPrice,
        downPaymentType,
        downPaymentValue
    );

    return toDollars(Math.max(0, toCents(totalPrice) - downPaymentCents));
}

function calculateAmortizedPayment(
    principal: number,
    annualInterestRate: number,
    totalMonths: number
): number {
    if (annualInterestRate === 0) {
        return principal / totalMonths;
    }

    const monthlyRate = toMonthlyRate(annualInterestRate);
    const growth = Math.pow(1 + monthlyRate, totalMonths);

    return (principal * monthlyRate * growth) / (growth - 1);
}

/**
 * Calculates the fixed monthly payment for a loan, rounded to cents.
 *
 * @throws {Error} If any input is invalid.
 */
export function calculateMonthlyPayment(
    principal: number,
    annualInterestRate: number,
    totalMonths: number
): number {
    assertFiniteNonNegative(principal, 'Principal');
    assertFiniteNonNegative(annualInterestRate, 'Annual interest rate');
    assertPositiveInteger(totalMonths, 'Total months');

    if (principal === 0) {
        return 0;
    }

    const payment = calculateAmortizedPayment(
        principal,
        annualInterestRate,
        totalMonths
    );

    if (!Number.isFinite(payment)) {
        throw new Error('Unable to calculate monthly payment');
    }

    return roundToCents(payment);
}
