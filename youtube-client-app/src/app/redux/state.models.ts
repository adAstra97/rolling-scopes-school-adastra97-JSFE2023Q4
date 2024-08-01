import { ICustomCard } from '../shared/models/custom-card.model';
import { ISearchItem } from '../shared/models/search-item.model';

export interface IAppState {
  youtubeCards: IYoutubeCardsState;
  customCards: ICustomCardsState;
}

export interface IYoutubeCardsState {
  youtubeCards: ISearchItem[];
  currentPage: number;
  nextPageToken: string | null;
  prevPageToken: string | null;
}

export interface ICustomCardsState {
  customCards: ICustomCard[];
}
