import type { ReactNode } from 'react';

interface FormFieldProps {
    label: string;
    htmlFor?: string;
    children: ReactNode;
}

export const FormField = ({ label, htmlFor, children }: FormFieldProps) => (
    <div className="form-group">
        <label htmlFor={htmlFor}>{label}</label>
        {children}
    </div>
);
