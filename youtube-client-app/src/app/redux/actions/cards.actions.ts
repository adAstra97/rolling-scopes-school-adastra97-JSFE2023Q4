import { createAction } from '@ngrx/store';

const actionSource = '[All cards]';

export const clearAllState = createAction(`${actionSource} Delete All Cards`);
