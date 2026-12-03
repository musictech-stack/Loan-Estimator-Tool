import { useState } from 'react';
import type { ChangeEvent, FocusEvent, InputHTMLAttributes } from 'react';

export interface NumberInputProps
    extends Omit<
        InputHTMLAttributes<HTMLInputElement>,
        'type' | 'value' | 'onChange'
    > {
    value: number;
    onValueChange: (value: number) => void;
}

/**
 * Number input that can be fully cleared while typing. Only valid numbers are
 * reported; on blur an empty field reverts to the last valid value.
 */
export const NumberInput = ({
    value,
    onValueChange,
    onBlur,
    ...inputProps
}: NumberInputProps) => {
    // Raw text while editing; null means show the committed value.
    const [draft, setDraft] = useState<string | null>(null);

    const handleChange = (event: ChangeEvent<HTMLInputElement>) => {
        const raw = event.target.value;

        setDraft(raw);

        if (raw === '') {
            return;
        }

        const parsed = Number(raw);

        if (Number.isFinite(parsed)) {
            onValueChange(parsed);
        }
    };

    const handleBlur = (event: FocusEvent<HTMLInputElement>) => {
        setDraft(null);
        onBlur?.(event);
    };

    return (
        <input
            {...inputProps}
            type="number"
            value={draft ?? value}
            onChange={handleChange}
            onBlur={handleBlur}
        />
    );
};
