
/**
 * Utility functions for calculating loan details.
 * Provides functions to safely calculate net principal and all loan strategies.
 */
import type { LoanCalculation, LoanInput } from '../../types/loan';
import { calculateNetPrincipal } from './amortizationMath';
import { calculateAllStrategies } from './prepaymentEngine';

function getNetPrincipalOrZero(input: LoanInput): number {
    try {
        return calculateNetPrincipal(
            input.totalPrice,
            input.downPaymentType,
            input.downPaymentValue
        );
    } catch {
        return 0;
    }
}

/**
 * Calculates all strategies without throwing, so half-typed input can be
 * shown as an error message instead of crashing the UI.
 */
export function calculateLoan(input: LoanInput): LoanCalculation {
    const netPrincipal = getNetPrincipalOrZero(input);

    try {
        return {
            netPrincipal,
            results: calculateAllStrategies(input),
            error: null,
        };
    } catch (error) {
        return {
            netPrincipal,
            results: null,
            error: error instanceof Error ? error.message : 'Invalid loan input',
        };
    }
}
