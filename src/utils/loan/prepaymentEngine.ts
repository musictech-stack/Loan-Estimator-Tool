import type {
    AllStrategiesResult,
    CalculationResult,
    LoanInput,
    Strategy,
} from '../../types/loan';
import {
    calculateMonthlyPayment,
    calculateNetPrincipal,
    getLoanTermMonths,
} from './amortizationMath';
import { toYearMonth } from '../date/dateUtils';
import { validateLoanInput } from '../validation/loanValidation';
import { runSimulation, type LoanTerms } from './loanSimulation';

/** Which prepayment features each strategy turns on. */
const STRATEGY_FEATURES: Record<
    Strategy,
    { extraYearly: boolean; annualIncrease: boolean }
> = {
    BASELINE: { extraYearly: false, annualIncrease: false },
    EXTRA_YEARLY_PAYMENT: { extraYearly: true, annualIncrease: false },
    ANNUAL_INCREASE_PERCENT: { extraYearly: false, annualIncrease: true },
    BOTH: { extraYearly: true, annualIncrease: true },
};

function withSavings(
    result: CalculationResult,
    baseline: CalculationResult
): CalculationResult {
    return {
        ...result,
        monthsSaved: Math.max(
            0,
            baseline.loanPeriodMonths - result.loanPeriodMonths
        ),
        interestSaved: Math.max(
            0,
            baseline.totalInterestPaid - result.totalInterestPaid
        ),
    };
}

/**
 * Runs every repayment strategy for the given loan and reports savings
 * relative to the baseline.
 *
 * @throws {Error} If the input is invalid or the payment cannot repay the loan.
 */
export function calculateAllStrategies(input: LoanInput): AllStrategiesResult {
    validateLoanInput(input);

    const principal = calculateNetPrincipal(
        input.totalPrice,
        input.downPaymentType,
        input.downPaymentValue
    );
    const totalMonths = getLoanTermMonths(
        input.amortizationYears,
        input.amortizationMonths
    );

    const terms: LoanTerms = {
        principal,
        annualRatePercent: input.annualInterestRate,
        totalMonths,
        basePayment: calculateMonthlyPayment(
            principal,
            input.annualInterestRate,
            totalMonths
        ),
        startMonth: toYearMonth(input.startDate),
        extraPaymentTiming: input.extraPaymentTiming,
    };

    const simulate = (strategy: Strategy): CalculationResult => {
        const features = STRATEGY_FEATURES[strategy];

        return runSimulation(terms, {
            strategy,
            extraYearlyPayment: features.extraYearly
                ? input.extraYearlyPayment
                : 0,
            annualIncreasePercent: features.annualIncrease
                ? input.annualIncreasePercent
                : 0,
        });
    };

    const baseline = simulate('BASELINE');

    return {
        baseline,
        extraYearlyPayment: withSavings(simulate('EXTRA_YEARLY_PAYMENT'), baseline),
        annualIncreasePercent: withSavings(
            simulate('ANNUAL_INCREASE_PERCENT'),
            baseline
        ),
        both: withSavings(simulate('BOTH'), baseline),
    };
}
