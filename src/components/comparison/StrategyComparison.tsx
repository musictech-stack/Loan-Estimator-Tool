import type { AllStrategiesResult } from '../../types/loan';
import { ComparisonTable } from './ComparisonTable';
import { PrintButton } from './PrintButton';

import './StrategyComparison.css';

interface StrategyComparisonProps {
    results: AllStrategiesResult;
}

export const StrategyComparison = ({ results }: StrategyComparisonProps) => (
    <section className="strategy-comparison">
        <div className="comparison-header">
            <h2 className="comparison-title">Strategy Comparison</h2>
            <PrintButton />
        </div>

        <ComparisonTable results={results} />
    </section>
);
