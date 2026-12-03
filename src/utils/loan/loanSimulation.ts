/**
 * This module contains functions for simulating loan repayment strategies, including regular installments and yearly extra payments.
 * 
 */
import { MONTHS_IN_YEAR } from '../../constants/loan';
import type {
    CalculationResult,
    ExtraPaymentTiming,
    MonthDetail,
    Strategy,
} from '../../types/loan';
import { toMonthlyRate } from './amortizationMath';
import { addMonthsToDateString } from '../date/dateUtils';
import { addCents, toCents, toDollars } from '../money';

/** Fixed loan terms shared by every strategy. */
export interface LoanTerms {
    principal: number;
    annualRatePercent: number;
    totalMonths: number;
    basePayment: number;
    startMonth: string; // YYYY-MM
    extraPaymentTiming: ExtraPaymentTiming;
}

/** The prepayment behaviour that distinguishes one strategy from another. */
export interface StrategyParams {
    strategy: Strategy;
    extraYearlyPayment: number;
    annualIncreasePercent: number;
}

/** Running totals, all in integer cents. */
interface SimulationState {
    balanceCents: number;
    paymentCents: number;
    totalPaymentsCents: number;
    totalInterestCents: number;
    totalExtraCents: number;
}

const isFirstMonthOfYear = (month: number): boolean =>
    (month - 1) % MONTHS_IN_YEAR === 0;

const isLastMonthOfYear = (month: number): boolean =>
    month % MONTHS_IN_YEAR === 0;

const isStartOfNewYear = (month: number): boolean =>
    month > 1 && isFirstMonthOfYear(month);

const isExtraPaymentMonth = (
    month: number,
    timing: ExtraPaymentTiming
): boolean =>
    timing === 'START_OF_YEAR'
        ? isFirstMonthOfYear(month)
        : isLastMonthOfYear(month);

function calculateMonthlyInterest(
    balanceCents: number,
    monthlyRate: number
): number {
    const interestCents = Math.round(balanceCents * monthlyRate);

    if (!Number.isSafeInteger(interestCents)) {
        throw new Error('Monthly interest exceeds supported precision');
    }

    return interestCents;
}

function increasePayment(
    paymentCents: number,
    annualIncreasePercent: number
): number {
    return toCents(toDollars(paymentCents) * (1 + annualIncreasePercent / 100));
}

/** Pays the regular installment and returns what was paid. */
function payInstallment(
    state: SimulationState,
    monthlyRate: number
): { interestCents: number; paidCents: number } {
    // The balance can already be cleared by a start-of-year extra payment.
    if (state.balanceCents <= 0) {
        return { interestCents: 0, paidCents: 0 };
    }

    const interestCents = calculateMonthlyInterest(
        state.balanceCents,
        monthlyRate
    );

    if (state.paymentCents <= interestCents) {
        throw new Error(
            'Monthly payment is insufficient to reduce loan principal'
        );
    }

    const principalPaidCents = Math.min(
        state.balanceCents,
        state.paymentCents - interestCents
    );
    const paidCents = principalPaidCents + interestCents;

    state.balanceCents -= principalPaidCents;
    state.totalPaymentsCents = addCents(state.totalPaymentsCents, paidCents);
    state.totalInterestCents = addCents(state.totalInterestCents, interestCents);

    return { interestCents, paidCents };
}

/** Pays the yearly lump sum if it is due in this month; returns the amount paid. */
function payYearlyExtra(
    state: SimulationState,
    month: number,
    extraYearlyPaymentCents: number,
    timing: ExtraPaymentTiming
): number {
    if (
        !isExtraPaymentMonth(month, timing) ||
        state.balanceCents <= 0 ||
        extraYearlyPaymentCents <= 0
    ) {
        return 0;
    }

    const extraPaidCents = Math.min(state.balanceCents, extraYearlyPaymentCents);

    state.balanceCents -= extraPaidCents;
    state.totalPaymentsCents = addCents(state.totalPaymentsCents, extraPaidCents);
    state.totalExtraCents = addCents(state.totalExtraCents, extraPaidCents);

    return extraPaidCents;
}

/**
 * Simulates repaying a loan month by month under one strategy.
 * Money is tracked in integer cents to avoid floating-point drift.
 * Savings versus the baseline are filled in by the caller.
 */
export function runSimulation(
    terms: LoanTerms,
    params: StrategyParams
): CalculationResult {
    const monthlyRate = toMonthlyRate(terms.annualRatePercent);
    const extraYearlyPaymentCents = toCents(params.extraYearlyPayment);

    const state: SimulationState = {
        balanceCents: toCents(terms.principal),
        paymentCents: toCents(terms.basePayment),
        totalPaymentsCents: 0,
        totalInterestCents: 0,
        totalExtraCents: 0,
    };

    // Pays the extra only at the timing the user chose.
    const payExtraAt = (timing: ExtraPaymentTiming, month: number): number =>
        terms.extraPaymentTiming === timing
            ? payYearlyExtra(state, month, extraYearlyPaymentCents, timing)
            : 0;

    const schedule: MonthDetail[] = [];
    let month = 0;

    while (state.balanceCents > 0 && month < terms.totalMonths) {
        month++;

        if (isStartOfNewYear(month)) {
            state.paymentCents = increasePayment(
                state.paymentCents,
                params.annualIncreasePercent
            );
        }

        const startExtraPaidCents = payExtraAt('START_OF_YEAR', month);
        const { interestCents, paidCents } = payInstallment(state, monthlyRate);
        const extraPaidCents =
            startExtraPaidCents + payExtraAt('END_OF_YEAR', month);

        schedule.push({
            month,
            payment: toDollars(paidCents),
            interestPaid: toDollars(interestCents),
            extraPaid: toDollars(extraPaidCents),
            remainingBalance: toDollars(state.balanceCents),
            date: addMonthsToDateString(terms.startMonth, month),
        });
    }

    return {
        strategy: params.strategy,
        principal: terms.principal,
        annualInterestRate: terms.annualRatePercent,
        extraYearlyPayment: params.extraYearlyPayment,
        extraPaymentTiming: terms.extraPaymentTiming,
        annualIncreasePercent: params.annualIncreasePercent,
        monthlyPayment: terms.basePayment,
        finalMonthlyPayment: schedule[schedule.length - 1]?.payment ?? 0,
        totalPayments: toDollars(state.totalPaymentsCents),
        totalInterestPaid: toDollars(state.totalInterestCents),
        totalExtraPaid: toDollars(state.totalExtraCents),
        loanPeriodMonths: month,
        monthsSaved: 0,
        interestSaved: 0,
        endDate: addMonthsToDateString(terms.startMonth, month),
        schedule,
    };
}
