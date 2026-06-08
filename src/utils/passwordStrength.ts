export interface PasswordStrength {
  hasNumber: boolean;
  hasUppercase: boolean;
  hasLowercase: boolean;
  hasSpecialCharacter: boolean;
}

export function getPasswordStrength(password: string): PasswordStrength {
  return {
    hasNumber: [...password].some(
      (character) => character >= '0' && character <= '9'
    ),
    hasUppercase: [...password].some(
      (character) => character >= 'A' && character <= 'Z'
    ),
    hasLowercase: [...password].some(
      (character) => character >= 'a' && character <= 'z'
    ),
    hasSpecialCharacter: [...password].some((character) => {
      const isLetter =
        (character >= 'a' && character <= 'z') ||
        (character >= 'A' && character <= 'Z');
      const isNumber = character >= '0' && character <= '9';

      return !isLetter && !isNumber;
    }),
  };
}
