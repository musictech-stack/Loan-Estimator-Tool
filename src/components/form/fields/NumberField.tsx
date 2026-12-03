import { FormField } from './FormField';
import { NumberInput, type NumberInputProps } from './NumberInput';

interface NumberFieldProps extends NumberInputProps {
    id: string;
    label: string;
}

/** A labelled number input. */
export const NumberField = ({ id, label, ...inputProps }: NumberFieldProps) => (
    <FormField label={label} htmlFor={id}>
        <NumberInput id={id} {...inputProps} />
    </FormField>
);
