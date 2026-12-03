import { useMemo, useState } from 'react';

import { ErrorMessage } from './components/feedback/ErrorMessage';
import { LoanInputForm } from './components/form/LoanInputForm';
import { StrategyComparison } from './components/comparison/StrategyComparison';
import { DEFAULT_LOAN_INPUT } from './constants/loanForm';
import type { LoanInput } from './types/loan';
import { calculateLoan } from './utils/loan/calculateLoan';

export const App = () => {
    const [input, setInput] = useState<LoanInput>(DEFAULT_LOAN_INPUT);

    const { netPrincipal, results, error } = useMemo(
        () => calculateLoan(input),
        [input]
    );

    return (
        <main className="app">
            <div className="app-container">
                <header className="app-header">
                    <h1>Universal Loan Prepayment Calculator</h1>

                    <p>
                        Simulate loan repayment strategies and compare
                        interest savings side by side.
                    </p>
                </header>

                <section className="app-content">
                    <LoanInputForm
                        input={input}
                        netPrincipal={netPrincipal}
                        onChange={setInput}
                    />

                    {results ? (
                        <StrategyComparison results={results} />
                    ) : (
                        <ErrorMessage message={error ?? 'Invalid loan input'} />
                    )}
                </section>
            </div>
        </main>
    );
};

export default App;
