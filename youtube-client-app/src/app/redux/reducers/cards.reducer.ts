import { createReducer, on } from '@ngrx/store';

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
  prevPageToken: '',
};

export const cardsReducer = createReducer(
  initialState,
  on(YoutubeCardsActions.clearSearchResults, (): ICardsState => initialState),
  on(
    YoutubeCardsActions.fetchSearchResultsSuccess,
    (state, { searchItems, nextPageToken, prevPageToken }): ICardsState => {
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
        prevPageToken,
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
    (state, { customCard }): ICardsState => ({
      ...state,
      customIds: [...state.customIds, customCard.id],
      cards: {
        ...state.cards,
        [customCard.id]: customCard,
      },
    })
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
  )
);
