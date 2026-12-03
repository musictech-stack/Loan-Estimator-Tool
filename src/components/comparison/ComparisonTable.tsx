import type { AllStrategiesResult } from '../../types/loan';
import { COMPARISON_METRICS, STRATEGY_COLUMNS } from './comparisonConfig';

interface ComparisonTableProps {
    results: AllStrategiesResult;
}

export const ComparisonTable = ({ results }: ComparisonTableProps) => (
    <div className="comparison-table-wrapper">
        <table className="comparison-table">
            <thead>
                <tr>
                    <th scope="col">Metric</th>

                    {STRATEGY_COLUMNS.map((column) => (
                        <th
                            key={column.key}
                            scope="col"
                            style={{ color: column.color }}
                        >
                            {column.label}
                        </th>
                    ))}
                </tr>
            </thead>

            <tbody>
                {COMPARISON_METRICS.map((metric) => {
                    const color = metric.highlightColor;

                    return (
                        <tr
                            key={metric.label}
                            className={color ? 'highlight-row' : undefined}
                        >
                            <th scope="row" style={{ color }}>
                                {metric.label}
                            </th>

                            {STRATEGY_COLUMNS.map((column) => (
                                <td key={column.key} style={{ color }}>
                                    {metric.getValue(results[column.key])}
                                </td>
                            ))}
                        </tr>
                    );
                })}
            </tbody>
        </table>
    </div>
);
