import { Injectable } from '@angular/core';
import { Actions, createEffect, ofType } from '@ngrx/effects';
import { Store } from '@ngrx/store';
import { catchError, from, map, of, switchMap } from 'rxjs';

import { DataService } from '../../core/services/data/data.service';
import * as YoutubeCardActions from '../actions/youtube-cards.actions';

@Injectable()
export class CardsEffects {
  constructor(
    private actions$: Actions,
    private dataService: DataService,
    private store: Store
  ) {}

  handleSearchInput$ = createEffect(() => {
    return this.actions$.pipe(
      ofType(YoutubeCardActions.clearAndFetchSearchResults),
      switchMap(({ query }) => {
        // eslint-disable-next-line @ngrx/no-dispatch-in-effects
        this.store.dispatch(YoutubeCardActions.clearSearchResults());

        return from(this.dataService.getSearchItems(query)).pipe(
          map(() => {
            const searchItems = this.dataService.searchItemsSignal();
            const nextPageToken = this.dataService.nextPageTokenSignal();

            return YoutubeCardActions.fetchSearchResultsSuccess({
              searchItems,
              nextPageToken,
            });
          }),
          catchError(() => of(YoutubeCardActions.fetchSearchResultsFailed()))
        );
      })
    );
  });

  fetchNextYoutubeCards$ = createEffect(() => {
    return this.actions$.pipe(
      ofType(YoutubeCardActions.fetchSearchResults),
      switchMap(({ query, nextPageToken }) => {
        return from(this.dataService.getSearchItems(query, nextPageToken)).pipe(
          map(() => {
            const searchItems = this.dataService.searchItemsSignal();
            const newNextPageToken = this.dataService.nextPageTokenSignal();

            return YoutubeCardActions.fetchSearchResultsSuccess({
              searchItems,
              nextPageToken: newNextPageToken,
            });
          }),
          catchError(() => of(YoutubeCardActions.fetchSearchResultsFailed()))
        );
      })
    );
  });
}
