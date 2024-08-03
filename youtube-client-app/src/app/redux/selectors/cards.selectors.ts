import { createFeatureSelector, createSelector } from '@ngrx/store';

import { ICustomCard } from '../../shared/models/custom-card.model';
import { ISearchItem } from '../../shared/models/search-item.model';
import { ICardsState } from '../state.models';

export const selectCardsStore = createFeatureSelector<ICardsState>('cards');

export const selectYoutubeCards = createSelector(
  selectCardsStore,
  (state: ICardsState) => state.youtubeIds.map(id => state.cards[id])
);

export const selectCustomCards = createSelector(
  selectCardsStore,
  (state: ICardsState) => state.customIds.map(id => state.cards[id])
);

export const selectFavoriteCards = createSelector(
  selectCardsStore,
  (state: ICardsState) => state.favoriteIds.map(id => state.cards[id])
);

export const selectFavoriteCardsIds = createSelector(
  selectCardsStore,
  (state: ICardsState) => state.favoriteIds
);

export const selectCurrentPage = createSelector(
  selectCardsStore,
  (state: ICardsState) => state.currentPage
);

export const selectNextPageToken = createSelector(
  selectCardsStore,
  (state: ICardsState) => state.nextPageToken
);

export const selectPrevPageToken = createSelector(
  selectCardsStore,
  (state: ICardsState) => state.prevPageToken
);

export const selectYoutubeAndCustomCardsPerPage = createSelector(
  selectCustomCards,
  selectYoutubeCards,
  selectCurrentPage,
  (customCards, youtubeVideos, currentPage) => {
    const itemsPerPage = 20;
    const startIndex = (currentPage - 1) * itemsPerPage;
    const endIndex = startIndex + itemsPerPage;
    return [...customCards, ...youtubeVideos].slice(startIndex, endIndex);
  }
);

export const selectHasMoreVideos = createSelector(
  selectCustomCards,
  selectYoutubeCards,
  selectCurrentPage,
  (customCards, youtubeVideos, currentPage) => {
    const itemsPerPage = 20;
    const totalItems = [...customCards, ...youtubeVideos].length;
    const lastPageStartIndex =
      Math.floor(totalItems / itemsPerPage) * itemsPerPage;
    return (currentPage - 1) * itemsPerPage < lastPageStartIndex;
  }
);

export const selectCustomCardById = (id: string) =>
  createSelector(selectCustomCards, (cards: (ISearchItem | ICustomCard)[]) =>
    cards.find(card => card.id === id)
  );
