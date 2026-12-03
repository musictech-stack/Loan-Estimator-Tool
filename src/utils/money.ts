import { CENTS_PER_DOLLAR } from '../constants/loan';

/** Converts dollars to integer cents. */
export function toCents(amount: number): number {
    if (!Number.isFinite(amount) || amount < 0) {
        throw new Error('Amount must be finite and non-negative');
    }

    const cents = Math.round(amount * CENTS_PER_DOLLAR);

    if (!Number.isSafeInteger(cents)) {
        throw new Error('Amount exceeds supported monetary precision');
    }

    return cents;
}

/** Converts integer cents to dollars. */
export function toDollars(cents: number): number {
    if (!Number.isSafeInteger(cents) || cents < 0) {
        throw new Error('Invalid monetary amount');
    }

    return cents / CENTS_PER_DOLLAR;
}

/** Adds two cent amounts, guarding against precision loss. */
export function addCents(first: number, second: number): number {
    const result = first + second;

    if (!Number.isSafeInteger(result)) {
        throw new Error('Financial calculation exceeds supported precision');
    }

    return result;
}

/** Rounds a dollar amount to the nearest cent. */
export function roundToCents(amount: number): number {
    return Math.round(amount * CENTS_PER_DOLLAR) / CENTS_PER_DOLLAR;
}
