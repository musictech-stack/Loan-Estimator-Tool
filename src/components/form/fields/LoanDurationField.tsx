import { MONTHS_IN_YEAR } from '../../../constants/loan';
import { FormField } from './FormField';
import { NumberInput } from './NumberInput';

interface LoanDurationFieldProps {
    years: number;
    months: number;
    onYearsChange: (years: number) => void;
    onMonthsChange: (months: number) => void;
}

export const LoanDurationField = ({
    years,
    months,
    onYearsChange,
    onMonthsChange,
}: LoanDurationFieldProps) => {
    const units = [
        {
            id: 'amortizationYears',
            label: 'Years',
            value: years,
            max: undefined,
            onValueChange: onYearsChange,
        },
        {
            id: 'amortizationMonths',
            label: 'Months',
            value: months,
            max: MONTHS_IN_YEAR - 1,
            onValueChange: onMonthsChange,
        },
    ];

    return (
        <FormField label="Loan Duration">
            <div className="duration-grid">
                {units.map(({ id, label, ...inputProps }) => (
                    <div key={id}>
                        <NumberInput
                            id={id}
                            min={0}
                            step={1}
                            placeholder={label}
                            {...inputProps}
                        />
                        <label htmlFor={id}>{label}</label>
                    </div>
                ))}
            </div>
        </FormField>
    );
};
