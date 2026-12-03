import {
    EXTRA_PAYMENT_TIMING_OPTIONS,
    LOAN_TYPE_OPTIONS,
} from '../../constants/loanForm';
import type { LoanInput } from '../../types/loan';
import { DownPaymentField } from './fields/DownPaymentField';
import { FormField } from './fields/FormField';
import { LoanDurationField } from './fields/LoanDurationField';
import { NumberField } from './fields/NumberField';
import { SelectInput } from './fields/SelectInput';

import './LoanInputForm.css';

interface LoanInputFormProps {
    input: LoanInput;
    netPrincipal: number;
    onChange: (updated: LoanInput) => void;
}

export const LoanInputForm = ({
    input,
    netPrincipal,
    onChange,
}: LoanInputFormProps) => {
    // Builds a change handler that updates a single field.
    const setField =
        <K extends keyof LoanInput>(field: K) =>
        (value: LoanInput[K]): void =>
            onChange({ ...input, [field]: value });

    // The month picker yields YYYY-MM; the model stores YYYY-MM-DD.
    const setStartMonth = (yearMonth: string): void => {
        if (yearMonth) {
            setField('startDate')(`${yearMonth}-01`);
        }
    };

    return (
        <section className="loan-input-form">
            <h2 className="form-title">Loan Parameters</h2>

            <div className="form-grid">
                <FormField label="Loan Type" htmlFor="loanType">
                    <SelectInput
                        id="loanType"
                        value={input.loanType}
                        options={LOAN_TYPE_OPTIONS}
                        onValueChange={setField('loanType')}
                    />
                </FormField>

                <NumberField
                    id="totalPrice"
                    label="Total Amount ($)"
                    min={0}
                    step={0.01}
                    value={input.totalPrice}
                    onValueChange={setField('totalPrice')}
                />

                <DownPaymentField
                    type={input.downPaymentType}
                    value={input.downPaymentValue}
                    netPrincipal={netPrincipal}
                    onTypeChange={setField('downPaymentType')}
                    onValueChange={setField('downPaymentValue')}
                />

                <NumberField
                    id="annualInterestRate"
                    label="Annual Interest Rate (%)"
                    min={0}
                    step={0.01}
                    value={input.annualInterestRate}
                    onValueChange={setField('annualInterestRate')}
                />

                <LoanDurationField
                    years={input.amortizationYears}
                    months={input.amortizationMonths}
                    onYearsChange={setField('amortizationYears')}
                    onMonthsChange={setField('amortizationMonths')}
                />

                <FormField label="Start Date" htmlFor="startDate">
                    <input
                        id="startDate"
                        type="month"
                        value={input.startDate.slice(0, 7)}
                        onChange={(event) => setStartMonth(event.target.value)}
                    />
                </FormField>

                <div className="form-divider" />

                <h3 className="section-title">Prepayment Strategies</h3>

                <NumberField
                    id="extraYearlyPayment"
                    label="Extra Yearly Payment ($)"
                    min={0}
                    step={0.01}
                    value={input.extraYearlyPayment}
                    onValueChange={setField('extraYearlyPayment')}
                />

                <FormField
                    label="Extra Payment Timing"
                    htmlFor="extraPaymentTiming"
                >
                    <SelectInput
                        id="extraPaymentTiming"
                        value={input.extraPaymentTiming}
                        options={EXTRA_PAYMENT_TIMING_OPTIONS}
                        onValueChange={setField('extraPaymentTiming')}
                    />
                </FormField>

                <NumberField
                    id="annualIncreasePercent"
                    label="Annual Payment Increase (%)"
                    min={0}
                    step={0.1}
                    value={input.annualIncreasePercent}
                    onValueChange={setField('annualIncreasePercent')}
                />
            </div>
        </section>
    );
};
