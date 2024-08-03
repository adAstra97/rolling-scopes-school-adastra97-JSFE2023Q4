import { createFeatureSelector, createSelector } from '@ngrx/store';

import { IYoutubeCardsState } from '../state.models';
import { selectCustomCards } from './custom-cards.selectors';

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

export const selectCombinedCardsPerPage = createSelector(
  selectCustomCards,
  selectYoutubeCards,
  selectCurrentPage,
  (customCards, youtubeVideos, currentPage) => {
    const startIndex = (currentPage - 1) * 20;
    const endIndex = startIndex + 20;
    return [...customCards, ...youtubeVideos].slice(startIndex, endIndex);
  }
);

export const selectCombinedCardsLength = createSelector(
  selectCustomCards,
  selectYoutubeCards,
  (customCards, youtubeCards) => {
    return [...customCards, ...youtubeCards].length;
  }
);

export const selectHasMoreVideos = createSelector(
  selectCustomCards,
  selectYoutubeCards,
  selectCurrentPage,
  (customCards, youtubeVideos, currentPage) => {
    const itemsPerPage = 20;
    const totalItems = customCards.length + youtubeVideos.length;
    const lastPageStartIndex =
      Math.floor((totalItems - 1) / itemsPerPage) * itemsPerPage;
    return (currentPage - 1) * itemsPerPage < lastPageStartIndex;
  }
);
