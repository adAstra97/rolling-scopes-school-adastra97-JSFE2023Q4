import { AbstractControl, ValidationErrors } from '@angular/forms';

export const PasswordValidator = (
  control: AbstractControl
): ValidationErrors | null => {
  const password = control.value;
  let errorMessage = "Your password isn't strong enough:";

  if (!password) return null;

  const hasUpperCase = /[A-Z]/.test(password);
  const hasLowerCase = /[a-z]/.test(password);
  const hasNumbers = /[0-9]/.test(password);
  const hasSpecialChars = /[!@#?]/.test(password);
  const isValidLength = password.length >= 8;

  if (password.length < 8) errorMessage += '- at least 8 characters';

  if (!hasUpperCase && !hasUpperCase)
    errorMessage += `
  - a mixture of both uppercase and lowercase letters`;

  if (!hasNumbers) errorMessage += '- a mixture of letters and numbers';

  if (!hasSpecialChars)
    errorMessage +=
      '- inclusion of at least one special character, e.g., ! @ # ? ]';

  const isValid =
    hasUpperCase &&
    hasLowerCase &&
    hasNumbers &&
    hasSpecialChars &&
    isValidLength;

  return !isValid
    ? {
        passwordStrength: `${errorMessage}`,
      }
    : null;
};
