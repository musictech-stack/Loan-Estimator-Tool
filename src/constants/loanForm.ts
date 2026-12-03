import type {
    DownPaymentType,
    ExtraPaymentTiming,
    LoanInput,
    LoanType,
} from '../types/loan';

export interface SelectOption<T extends string> {
    value: T;
    label: string;
}

export const DEFAULT_LOAN_INPUT: LoanInput = {
    loanType: 'Home Mortgage',
    totalPrice: 400000,
    downPaymentType: 'PERCENTAGE',
    downPaymentValue: 20,
    annualInterestRate: 6.5,
    amortizationYears: 30,
    amortizationMonths: 0,
    startDate: '2026-01-01',
    extraYearlyPayment: 5000,
    extraPaymentTiming: 'END_OF_YEAR',
    paymentFrequency: 'MONTHLY',
    annualIncreasePercent: 3,
};

export const LOAN_TYPE_OPTIONS: readonly SelectOption<LoanType>[] = [
    { value: 'Home Mortgage', label: 'Home Mortgage' },
    { value: 'Auto Loan', label: 'Auto / Vehicle Loan' },
    { value: 'Personal Loan', label: 'Personal Loan' },
    { value: 'Commercial Loan', label: 'Commercial Property Loan' },
];

export const DOWN_PAYMENT_TYPE_OPTIONS: readonly SelectOption<DownPaymentType>[] = [
    { value: 'PERCENTAGE', label: '%' },
    { value: 'DOLLAR', label: '$' },
];

export const EXTRA_PAYMENT_TIMING_LABELS: Record<ExtraPaymentTiming, string> = {
    END_OF_YEAR: 'End of year',
    START_OF_YEAR: 'Start of year',
};

export const EXTRA_PAYMENT_TIMING_OPTIONS: readonly SelectOption<ExtraPaymentTiming>[] =
    (Object.keys(EXTRA_PAYMENT_TIMING_LABELS) as ExtraPaymentTiming[]).map(
        (value) => ({ value, label: EXTRA_PAYMENT_TIMING_LABELS[value] })
    );
