import { ICardItem } from '../shared/models/card-item.model';

export interface ICardsState {
  cards: Record<string, ICardItem>;
  favoriteIds: string[];
  customIds: string[];
  youtubeIds: string[];
  currentPage: number;
  nextPageToken?: string;
}

export interface IAppState {
  cards: ICardsState;
}
