import {
    DOWN_PAYMENT_TYPE_OPTIONS,
} from '../../../constants/loanForm';
import { MAX_DOWN_PAYMENT_PERCENT } from '../../../constants/loan';
import type { DownPaymentType } from '../../../types/loan';
import { formatCurrency } from '../../../utils/formatting/formatCurrency';
import { FormField } from './FormField';
import { NumberInput } from './NumberInput';
import { SelectInput } from './SelectInput';

interface DownPaymentFieldProps {
    type: DownPaymentType;
    value: number;
    netPrincipal: number;
    onTypeChange: (type: DownPaymentType) => void;
    onValueChange: (value: number) => void;
}

export const DownPaymentField = ({
    type,
    value,
    netPrincipal,
    onTypeChange,
    onValueChange,
}: DownPaymentFieldProps) => (
    <FormField label="Down Payment" htmlFor="downPaymentValue">
        <div className="input-group">
            <SelectInput
                ariaLabel="Down payment type"
                value={type}
                options={DOWN_PAYMENT_TYPE_OPTIONS}
                onValueChange={onTypeChange}
            />

            <NumberInput
                id="downPaymentValue"
                min={0}
                max={type === 'PERCENTAGE' ? MAX_DOWN_PAYMENT_PERCENT : undefined}
                step={0.01}
                value={value}
                onValueChange={onValueChange}
            />
        </div>

        <p className="principal-display">
            Net Loan Principal:
            <strong>{formatCurrency(netPrincipal)}</strong>
        </p>
    </FormField>
);
