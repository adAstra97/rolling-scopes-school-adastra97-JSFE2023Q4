import { createFeatureSelector, createSelector } from '@ngrx/store';

import { ICustomCardsState } from '../state.models';

export const selectCustomCardsStore =
  createFeatureSelector<ICustomCardsState>('customCards');

export const selectCustomCards = createSelector(
  selectCustomCardsStore,
  (state: ICustomCardsState) => state.customCards
);
