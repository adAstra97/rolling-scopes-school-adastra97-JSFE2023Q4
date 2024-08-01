import { createAction, props } from '@ngrx/store';

const actionSource = '[Custom Card]';

interface ICustomCard {
  id: string;
  title: string;
  description?: string;
  imageUrl: string;
  videoUrl: string;
  creationDate: string;
}

export const createCustomCard = createAction(
  `${actionSource} Create Custom Card`,
  props<{ customCard: ICustomCard }>()
);

export const deleteCustomCard = createAction(
  `${actionSource} Delete Custom Card`,
  props<{ customCardId: string }>()
);
