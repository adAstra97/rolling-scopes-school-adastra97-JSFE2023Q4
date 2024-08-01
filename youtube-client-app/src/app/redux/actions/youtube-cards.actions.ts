import { createAction, props } from '@ngrx/store';

import { ISearchItem } from '../../shared/models/search-item.model';

const actionSource = '[Youtube API]';

export const fetchSearchResults = createAction(
  `${actionSource} Fetch Youtube Videos`
);

export const fetchSearchResultsSuccess = createAction(
  `${actionSource} Fetch Youtube Videos Success`,
  props<{
    searchItems: ISearchItem[];
    nextPageToken: string | null;
    prevPageToken: string | null;
  }>()
);

export const fetchSearchResultsFailed = createAction(
  `${actionSource} Fetch Youtube Videos Failed`
);
