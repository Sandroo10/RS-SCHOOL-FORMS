interface FieldErrorProps {
  message?: string;
}

export function FieldError({ message }: FieldErrorProps) {
  return <p className="fieldError">{message ?? '\u00a0'}</p>;
}
