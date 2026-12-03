export type Strategy =
    | 'BASELINE'
    | 'EXTRA_YEARLY_PAYMENT'
    | 'ANNUAL_INCREASE_PERCENT'
    | 'BOTH';

export type LoanType =
    | 'Home Mortgage'
    | 'Auto Loan'
    | 'Personal Loan'
    | 'Commercial Loan';

export type DownPaymentType = 'DOLLAR' | 'PERCENTAGE';

export type PaymentFrequency = 'MONTHLY' | 'BIWEEKLY' | 'WEEKLY';

export type ExtraPaymentTiming = 'START_OF_YEAR' | 'END_OF_YEAR';

export interface LoanInput {
    loanType: LoanType;
    totalPrice: number;
    downPaymentType: DownPaymentType;
    downPaymentValue: number;
    annualInterestRate: number;
    amortizationYears: number;
    amortizationMonths: number;
    startDate: string; // Format: YYYY-MM-DD
    extraYearlyPayment: number;
    extraPaymentTiming: ExtraPaymentTiming;
    paymentFrequency: PaymentFrequency;
    annualIncreasePercent: number;
}

//===================================================

export interface MonthDetail {
    month: number;
    payment: number;
    interestPaid: number;
    extraPaid: number;
    remainingBalance: number;
    date: string;
}

//====================================================
 
export interface CalculationResult {
    strategy: Strategy;
    // Parameters this strategy was simulated with.
    principal: number;
    annualInterestRate: number;
    extraYearlyPayment: number;
    extraPaymentTiming: ExtraPaymentTiming;
    annualIncreasePercent: number;
    monthlyPayment: number;
    finalMonthlyPayment: number;
    totalPayments: number;
    totalInterestPaid: number;
    totalExtraPaid: number;
    loanPeriodMonths: number;
    monthsSaved: number; // Compared to baseline
    interestSaved: number; // Compared to baseline
    endDate: string; // Format: YYYY-MM
    schedule: MonthDetail[];
}

//====================================================

export interface AllStrategiesResult {
    baseline: CalculationResult;
    extraYearlyPayment: CalculationResult;
    annualIncreasePercent: CalculationResult;
    both: CalculationResult;
}

//====================================================

/** Outcome of a calculation attempt; invalid input yields `error` instead of throwing. */
export interface LoanCalculation {
    netPrincipal: number;
    results: AllStrategiesResult | null;
    error: string | null;
}