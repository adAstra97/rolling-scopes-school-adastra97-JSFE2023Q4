import { ActionReducerMap } from '@ngrx/store';

import { customCardsReducer } from './reducers/custom-cards.reducers';
import { youtubeCardsReducer } from './reducers/youtube-cards.reducers';
import { IAppState } from './state.models';

export const reducers: ActionReducerMap<IAppState> = {
  youtubeCards: youtubeCardsReducer,
  customCards: customCardsReducer,
};
