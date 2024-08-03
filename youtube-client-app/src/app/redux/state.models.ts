import { ICustomCard } from '../shared/models/custom-card.model';
import { ISearchItem } from '../shared/models/search-item.model';

export interface ICardsState {
  cards: Record<string, ISearchItem | ICustomCard>;
  favoriteIds: string[];
  customIds: string[];
  youtubeIds: string[];
  currentPage: number;
  nextPageToken?: string;
  prevPageToken?: string;
}

export interface IAppState {
  cards: ICardsState;
}
