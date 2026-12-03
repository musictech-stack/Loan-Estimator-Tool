import './ErrorMessage.css';

interface ErrorMessageProps {
    message: string;
}

export const ErrorMessage = ({ message }: ErrorMessageProps) => (
    <div role="alert" className="error-message">
        <strong className="error-message-title">Cannot calculate</strong>
        <span>{message}</span>
    </div>
);
