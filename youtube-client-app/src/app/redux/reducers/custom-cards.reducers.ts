import { createReducer, on } from '@ngrx/store';

import * as CustomCardsActions from '../actions/custom-cards.actions';
import { ICustomCardsState } from '../state.models';

export const initialCustomCardsState: ICustomCardsState = {
  customCards: [],
};

export const customCardsReducer = createReducer(
  initialCustomCardsState,
  on(
    CustomCardsActions.createCustomCard,
    (state, { customCard }): ICustomCardsState => ({
      ...state,
      customCards: [...state.customCards, customCard],
    })
  ),
  on(CustomCardsActions.deleteCustomCard, (state, { customCardId }) => ({
    ...state,
    customCards: state.customCards.filter((_, idx) => idx !== +customCardId),
  }))
);
