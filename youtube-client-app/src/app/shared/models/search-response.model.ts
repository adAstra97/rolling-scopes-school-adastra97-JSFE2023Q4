import { ICardItem } from './card-item.model';

export interface ISearchResponse {
  kind: string;
  etag: string;
  pageInfo: IPageInfo;
  items: ICardItem[];
  nextPageToken?: string;
  prevPageToken?: string;
}

interface IPageInfo {
  totalResults: number;
  resultsPerPage: number;
}
