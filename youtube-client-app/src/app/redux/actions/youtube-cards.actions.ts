import { createAction, props } from '@ngrx/store';

import { ICardItem } from '../../shared/models/card-item.model';

const actionSource = '[Youtube API]';

export const fetchSearchResults = createAction(
  `${actionSource} Fetch Youtube Videos`,
  props<{ query: string; nextPageToken?: string }>()
);

export const clearAndFetchSearchResults = createAction(
  `${actionSource} Clear and Fetch Search Results`,
  props<{ query: string }>()
);

export const fetchSearchResultsSuccess = createAction(
  `${actionSource} Fetch Youtube Videos Success`,
  props<{
    searchItems: ICardItem[];
    nextPageToken?: string;
  }>()
);

export const fetchSearchResultsFailed = createAction(
  `${actionSource} Fetch Youtube Videos Failed`
);

export const clearSearchResults = createAction(
  `${actionSource} Clear Search Results`
);

export const setCurrentPage = createAction(
  `${actionSource} Set Current Page`,
  props<{ page: number }>()
);

export const toggleFavorite = createAction(
  `${actionSource} Toggle Favorite`,
  props<{ cardId: string }>()
);
