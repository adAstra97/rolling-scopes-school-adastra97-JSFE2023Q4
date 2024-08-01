import { createFeatureSelector, createSelector } from '@ngrx/store';

import { IYoutubeCardsState } from '../state.models';

export const selectYoutubeCardsStore =
  createFeatureSelector<IYoutubeCardsState>('youtubeCards');

export const selectYoutubeCards = createSelector(
  selectYoutubeCardsStore,
  (state: IYoutubeCardsState) => state.youtubeCards
);

export const selectCurrentPage = createSelector(
  selectYoutubeCardsStore,
  (state: IYoutubeCardsState) => state.currentPage
);
export const selectNextPageToken = createSelector(
  selectYoutubeCardsStore,
  (state: IYoutubeCardsState) => state.nextPageToken
);
export const selectPrevPageToken = createSelector(
  selectYoutubeCardsStore,
  (state: IYoutubeCardsState) => state.prevPageToken
);
