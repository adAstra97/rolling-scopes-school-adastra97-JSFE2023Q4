import { createReducer, on } from '@ngrx/store';

import * as CardsActions from '../actions/cards.actions';
import * as CustomCardsActions from '../actions/custom-cards.actions';
import * as YoutubeCardsActions from '../actions/youtube-cards.actions';
import { ICardsState } from '../state.models';

export const initialState: ICardsState = {
  cards: {},
  favoriteIds: [],
  customIds: [],
  youtubeIds: [],
  currentPage: 1,
  nextPageToken: '',
};

export const cardsReducer = createReducer(
  initialState,
  on(YoutubeCardsActions.clearSearchResults, (state): ICardsState => {
    const updatedCards = Object.fromEntries(
      Object.entries(state.cards).filter(([id]) =>
        [...state.favoriteIds, ...state.customIds].includes(id)
      )
    );

    return {
      ...state,
      cards: updatedCards,
      youtubeIds: [],
      currentPage: 1,
      nextPageToken: '',
    };
  }),
  on(
    YoutubeCardsActions.fetchSearchResultsSuccess,
    (state, { searchItems, nextPageToken }): ICardsState => {
      const newCards = Object.fromEntries(
        searchItems.map(video => [
          typeof video.id === 'string' ? video.id : video.id.videoId,
          video,
        ])
      );
      const youtubeIds = searchItems.map(video =>
        typeof video.id === 'string' ? video.id : video.id.videoId
      );

      return {
        ...state,
        cards: { ...state.cards, ...newCards },
        youtubeIds: [...state.youtubeIds, ...youtubeIds],
        nextPageToken,
      };
    }
  ),
  on(YoutubeCardsActions.toggleFavorite, (state, { cardId }): ICardsState => {
    const isFavorite = state.favoriteIds.includes(cardId);
    const favoriteIds = isFavorite
      ? state.favoriteIds.filter(id => id !== cardId)
      : [...state.favoriteIds, cardId];
    return {
      ...state,
      favoriteIds,
    };
  }),
  on(
    CustomCardsActions.createCustomCard,
    (state, { customCard }): ICardsState => {
      const idToAdd =
        typeof customCard.id === 'string'
          ? customCard.id
          : customCard.id.videoId;

      return {
        ...state,
        currentPage: 1,
        customIds: [...state.customIds, idToAdd],
        cards: {
          ...state.cards,
          [idToAdd]: customCard,
        },
      };
    }
  ),
  on(
    CustomCardsActions.deleteCustomCard,
    (state, { customCardId }): ICardsState => {
      const updatedCards = { ...state.cards };
      delete updatedCards[customCardId];

      return {
        ...state,
        customIds: state.customIds.filter(id => id !== customCardId),
        cards: updatedCards,
      };
    }
  ),
  on(
    YoutubeCardsActions.setCurrentPage,
    (state, { page }): ICardsState => ({
      ...state,
      currentPage: page,
    })
  ),
  on(CardsActions.clearAllState, (): ICardsState => initialState)
);
