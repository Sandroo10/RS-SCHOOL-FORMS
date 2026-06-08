import { getPasswordStrength } from '../utils/passwordStrength';

interface PasswordStrengthProps {
  password: string;
}

export function PasswordStrength({ password }: PasswordStrengthProps) {
  const strength = getPasswordStrength(password);
  const items = [
    ['1 number', strength.hasNumber],
    ['1 uppercase', strength.hasUppercase],
    ['1 lowercase', strength.hasLowercase],
    ['1 special character', strength.hasSpecialCharacter],
  ] as const;

  return (
    <ul className="passwordStrength" aria-label="Password strength">
      {items.map(([label, isComplete]) => (
        <li key={label} className={isComplete ? 'complete' : ''}>
          {label}
        </li>
      ))}
    </ul>
  );
}
