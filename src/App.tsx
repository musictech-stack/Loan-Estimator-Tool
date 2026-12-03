import { useMemo, useState } from 'react';

import { ErrorMessage } from './components/feedback/ErrorMessage';
import { LoanInputForm } from './components/form/LoanInputForm';
import { StrategyComparison } from './components/comparison/StrategyComparison';
import { DEFAULT_LOAN_INPUT } from './constants/loanForm';
import type { LoanInput } from './types/loan';
import { calculateLoan } from './utils/loan/calculateLoan';
import './App.css';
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
                    <h1>
                        <span>Loan</span>{' '}
                        <span className="app-title-accent">Estimator</span>
                    </h1>

                    <p className="app-header-description">
                       Estimate loan payments, explore early repayment strategies, and compare potential interest savings.
                    </p>

                    <div className="app-notices">
                        <p>
                            <strong>Portfolio Demonstration Notice:</strong>{' '}
                            This application was developed as a personal
                            portfolio project to showcase software development,
                            problem-solving, and application design skills. It
                            is intended for educational and demonstration
                            purposes only, not as a commercial financial product
                            or a substitute for professional financial advice.
                            All calculations are estimates and are provided
                            without guarantees of accuracy or reliability. Please
                            read the full disclaimer at the bottom of this page.
                        </p>
                        <p>
                            <strong>Development Notice:</strong> Some features
                            are currently under development and may be
                            incomplete, unavailable, or may not function as
                            intended. Functionality and results may change as
                            development continues.

                        </p>
                    </div>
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

                <aside className="app-disclaimer" aria-labelledby="disclaimer-heading">
                    <h2 id="disclaimer-heading">
                        Disclaimer – Loan Estimator Demo
                    </h2>
                    <p>
                        This application is a portfolio demonstration developed
                        for educational and informational purposes only. It is
                        provided "AS IS" without any warranties or guarantees,
                        express or implied, regarding the accuracy, reliability, availability,
                        or completeness of its calculations, features, or results.
                    </p>
                    <p>
                        The calculations provided by this application are
                        estimates only and should NOT be considered financial,
                        legal, or lending advice. Actual loan terms, interest
                        rates, payment amounts, and repayment schedules may vary
                        depending on the lender, applicable fees, taxes, and
                        other conditions.
                    </p>
                    <p>
                        To the extent permitted by applicable law, the creator disclaims any and all liability or responsibility for
                        any errors, omissions, inaccuracies, or losses arising
                        from the use of this application or decisions made based
                        on its results. Users should independently verify all
                        calculations and consult qualified financial
                        professionals or lending institutions before making
                        financial decisions.
                    </p>
                    <p>
                        By using this application, you acknowledge and accept
                        that it is a demonstration tool and NOT a substitute
                        for professional financial advice. Always consult
                        qualified experts for personalized guidance regarding
                        loans and financial decisions.
                    </p>
                </aside>

                <aside className="app-footer" aria-labelledby="footer-heading">
                    <h2 id="footer-heading">Use at Your Own Risk</h2>
                    <p>
                        Users are responsible for independently evaluating and verifying any information or results obtained through this application before relying on them. Use of this application is voluntary and at the user's own discretion.
                    </p>
                </aside>
            </div>
        </main>
    );
};

export default App;
