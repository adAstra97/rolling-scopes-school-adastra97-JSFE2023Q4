import { AbstractControl, ValidationErrors } from '@angular/forms';

export const DateValidator = (
  control: AbstractControl
): ValidationErrors | null => {
  const today = new Date();
  const selectedDate = new Date(control.value);
  if (selectedDate > today) {
    return { invalidDate: true };
  }
  return null;
};
