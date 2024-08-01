import { createAction, props } from '@ngrx/store';

import { ICustomCard } from '../../shared/models/custom-card.model';

const actionSource = '[Custom Card]';

export const createCustomCard = createAction(
  `${actionSource} Create Custom Card`,
  props<{ customCard: ICustomCard }>()
);

export const deleteCustomCard = createAction(
  `${actionSource} Delete Custom Card`,
  props<{ customCardId: string }>()
);
