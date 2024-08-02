import { createFeatureSelector, createSelector } from '@ngrx/store';

import { ICustomCard } from '../../shared/models/custom-card.model';
import { ICustomCardsState } from '../state.models';

export const selectCustomCardsStore =
  createFeatureSelector<ICustomCardsState>('customCards');

export const selectCustomCards = createSelector(
  selectCustomCardsStore,
  (state: ICustomCardsState) => state.customCards
);

export const selectCustomCardById = (id: string) =>
  createSelector(selectCustomCards, (cards: ICustomCard[]) =>
    cards.find(card => card.id === id)
  );
