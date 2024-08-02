import { createReducer, on } from '@ngrx/store';

import * as YoutubeCardsActions from '../actions/youtube-cards.actions';
import { IYoutubeCardsState } from '../state.models';

export const initialYoutubeCardsState: IYoutubeCardsState = {
  youtubeCards: [],
  currentPage: 1,
  nextPageToken: '',
  prevPageToken: '',
};

export const youtubeCardsReducer = createReducer(
  initialYoutubeCardsState,
  on(
    YoutubeCardsActions.fetchSearchResultsSuccess,
    (
      state,
      { searchItems, nextPageToken, prevPageToken }
    ): IYoutubeCardsState => ({
      ...state,
      youtubeCards: [...searchItems],
      nextPageToken,
      prevPageToken,
    })
  ),
  on(
    YoutubeCardsActions.clearSearchResults,
    (): IYoutubeCardsState => initialYoutubeCardsState
  )
);
