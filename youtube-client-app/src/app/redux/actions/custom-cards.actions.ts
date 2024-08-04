import { createAction, props } from '@ngrx/store';

import { ICardItem } from '../../shared/models/card-item.model';

const actionSource = '[Custom Card]';

export const createCustomCard = createAction(
  `${actionSource} Create Custom Card`,
  props<{ customCard: ICardItem }>()
);

export const deleteCustomCard = createAction(
  `${actionSource} Delete Custom Card`,
  props<{ customCardId: string }>()
);
