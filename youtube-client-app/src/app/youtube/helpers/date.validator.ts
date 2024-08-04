import { AbstractControl, ValidationErrors } from '@angular/forms';

export const DateValidator = (
  control: AbstractControl
): ValidationErrors | null => {
  const today = new Date();
  const selectedDate = new Date(control.value);
  today.setHours(0, 0, 0, 0);
  selectedDate.setHours(0, 0, 0, 0);

  if (selectedDate > today || selectedDate < today) {
    return { invalidDate: true };
  }
  return null;
};
