import { createAction, props } from '@ngrx/store';

import { ISearchItem } from '../../shared/models/search-item.model';

const actionSource = '[Youtube API]';

export const fetchSearchResults = createAction(
  `${actionSource} Fetch Youtube Videos`,
  props<{ query: string; nextPageToken?: string; prevPageToken?: string }>()
);

export const fetchSearchResultsSuccess = createAction(
  `${actionSource} Fetch Youtube Videos Success`,
  props<{
    searchItems: ISearchItem[];
    nextPageToken?: string;
    prevPageToken?: string;
  }>()
);

export const fetchSearchResultsFailed = createAction(
  `${actionSource} Fetch Youtube Videos Failed`
);

export const clearSearchResults = createAction(
  `${actionSource} Clear Search Results`
);
