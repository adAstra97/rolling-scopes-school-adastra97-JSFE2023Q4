import { ActionReducerMap } from '@ngrx/store';

import { cardsReducer } from './reducers/cards.reducer';
import { IAppState } from './state.models';

export const reducers: ActionReducerMap<IAppState> = {
  cards: cardsReducer,
};
