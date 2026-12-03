import './PrintButton.css';

interface PrintButtonProps {
    label?: string;
}

/** Opens the browser print dialog; hidden from the printout itself. */
export const PrintButton = ({ label = 'Print' }: PrintButtonProps) => (
    <button
        type="button"
        className="print-button"
        onClick={() => window.print()}
    >
        {label}
    </button>
);
