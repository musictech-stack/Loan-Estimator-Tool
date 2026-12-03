import { EXTRA_PAYMENT_TIMING_LABELS } from '../../constants/loanForm';
import type { AllStrategiesResult, CalculationResult } from '../../types/loan';
import { formatCurrency } from '../../utils/formatting/formatCurrency';
import { formatLoanDuration } from '../../utils/formatting/formatDuration';
import { formatPercent } from '../../utils/formatting/formatPercent';

export interface StrategyColumn {
    key: keyof AllStrategiesResult;
    label: string;
    color: string;
}

export interface ComparisonMetric {
    label: string;
    getValue: (result: CalculationResult) => string;
    /** When set, the row is emphasised in this colour. */
    highlightColor?: string;
}

export const STRATEGY_COLUMNS: readonly StrategyColumn[] = [
    { key: 'baseline', label: 'Standard Baseline', color: '#94a3b8' },
    { key: 'extraYearlyPayment', label: 'Extra Yearly Payment', color: '#34d399' },
    { key: 'annualIncreasePercent', label: 'Annual Increase', color: '#60a5fa' },
    { key: 'both', label: 'Both Combined', color: '#fbbf24' },
];

export const COMPARISON_METRICS: readonly ComparisonMetric[] = [
    {
        label: 'Mortgage Amount',
        getValue: (result) => formatCurrency(result.principal),
    },
    {
        label: 'Interest Rate',
        getValue: (result) => formatPercent(result.annualInterestRate),
    },
    {
        label: 'Extra Yearly Payment',
        getValue: (result) => formatCurrency(result.extraYearlyPayment),
    },
    {
        label: 'Extra Payment Timing',
        getValue: (result) =>
            result.extraYearlyPayment > 0
                ? EXTRA_PAYMENT_TIMING_LABELS[result.extraPaymentTiming]
                : '—',
    },
    {
        label: 'Annual Payment Increase',
        getValue: (result) => formatPercent(result.annualIncreasePercent),
    },
    {
        label: 'Initial Monthly Payment',
        getValue: (result) => formatCurrency(result.monthlyPayment),
    },
    {
        label: 'Final Monthly Payment',
        getValue: (result) => formatCurrency(result.finalMonthlyPayment),
    },
    {
        label: 'Total Interest Paid',
        getValue: (result) => formatCurrency(result.totalInterestPaid),
    },
    {
        label: 'Total Extra Payments',
        getValue: (result) => formatCurrency(result.totalExtraPaid),
    },
    {
        label: 'Total Payments',
        getValue: (result) => formatCurrency(result.totalPayments),
    },
    {
        label: 'Payoff Duration',
        getValue: (result) => formatLoanDuration(result.loanPeriodMonths),
    },
    {
        label: 'Estimated Payoff Date',
        getValue: (result) => result.endDate,
    },
    {
        label: 'Interest Saved',
        getValue: (result) => formatCurrency(result.interestSaved),
        highlightColor: '#34d399',
    },
    {
        label: 'Time Saved',
        getValue: (result) => formatLoanDuration(result.monthsSaved),
        highlightColor: '#818cf8',
    },
];
