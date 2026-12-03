import type { SelectOption } from '../../../constants/loanForm';

interface SelectInputProps<T extends string> {
    id?: string;
    ariaLabel?: string;
    value: T;
    options: readonly SelectOption<T>[];
    onValueChange: (value: T) => void;
}

export const SelectInput = <T extends string>({
    id,
    ariaLabel,
    value,
    options,
    onValueChange,
}: SelectInputProps<T>) => (
    <select
        id={id}
        aria-label={ariaLabel}
        value={value}
        onChange={(event) => onValueChange(event.target.value as T)}
    >
        {options.map((option) => (
            <option key={option.value} value={option.value}>
                {option.label}
            </option>
        ))}
    </select>
);
