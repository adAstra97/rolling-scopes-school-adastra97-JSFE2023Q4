import { Injectable } from '@angular/core';
import { Actions, createEffect, ofType } from '@ngrx/effects';
import { catchError, map, of, switchMap } from 'rxjs';

import { DataService } from '../../core/services/data/data.service';
import { fetchSearchResults } from '../actions/youtube-cards.actions';
import * as YoutubeCardActions from '../actions/youtube-cards.actions';

@Injectable()
export class YoutubeCardsEffects {
  constructor(
    private actions$: Actions,
    private dataService: DataService
  ) {}

  searchYoutubeCards$ = createEffect(() => {
    return this.actions$.pipe(
      ofType(fetchSearchResults),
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
