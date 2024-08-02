import { Injectable } from '@angular/core';
import { Actions, createEffect, ofType } from '@ngrx/effects';
import { Store } from '@ngrx/store';
import { catchError, map, of, switchMap } from 'rxjs';

import { DataService } from '../../core/services/data/data.service';
import * as YoutubeCardActions from '../actions/youtube-cards.actions';

@Injectable()
export class YoutubeCardsEffects {
  constructor(
    private actions$: Actions,
    private dataService: DataService,
    private store: Store
  ) {}

  clearAndFetchSearchResults$ = createEffect(() => {
    return this.actions$.pipe(
      ofType(YoutubeCardActions.clearAndFetchSearchResults),
      switchMap(({ query }) => {
        // eslint-disable-next-line @ngrx/no-dispatch-in-effects
        this.store.dispatch(YoutubeCardActions.clearSearchResults());

        return this.dataService.getSearchItems(query).pipe(
          map(response => {
            return YoutubeCardActions.fetchSearchResultsSuccess({
              searchItems: response.items,
              nextPageToken: response.nextPageToken,
              prevPageToken: response.prevPageToken,
            });
          }),
          catchError(() => of(YoutubeCardActions.fetchSearchResultsFailed()))
        );
      })
    );
  });

  searchYoutubeCards$ = createEffect(() => {
    return this.actions$.pipe(
      ofType(YoutubeCardActions.fetchSearchResults),
      switchMap(({ query, nextPageToken, prevPageToken }) => {
        return this.dataService
          .getSearchItems(query, nextPageToken, prevPageToken)
          .pipe(
            map(response => {
              return YoutubeCardActions.fetchSearchResultsSuccess({
                searchItems: response.items,
                nextPageToken: response.nextPageToken,
                prevPageToken: response.prevPageToken,
              });
            }),
            catchError(() => of(YoutubeCardActions.fetchSearchResultsFailed()))
          );
      })
    );
  });
}
