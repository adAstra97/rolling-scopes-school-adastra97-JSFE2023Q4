import { HttpClient, HttpParams } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Store } from '@ngrx/store';
import {
  BehaviorSubject,
  catchError,
  concatMap,
  map,
  Observable,
  of,
  retry,
} from 'rxjs';

import * as CardsSelectors from '../../../redux/selectors/cards.selectors';
import { ICustomCard } from '../../../shared/models/custom-card.model';
import { ISearchItem } from '../../../shared/models/search-item.model';
import { ISearchResponse } from '../../../shared/models/search-response.model';

@Injectable({
  providedIn: 'root',
})
export class DataService {
  private searchQuery: BehaviorSubject<string> = new BehaviorSubject<string>(
    ''
  );
  private readonly SEARCH_URL = 'search';
  private readonly VIDEOS_URL = 'videos';
  private videosId: string[] = [];

  constructor(
    private http: HttpClient,
    private store: Store
  ) {}

  public setSearchQuery(query: string): void {
    this.searchQuery.next(query);
    console.log(this.searchQuery.value);
  }

  public getSearchQuery(): Observable<string> {
    return this.searchQuery.asObservable();
  }

  public getSearchItems(
    value: string,
    nextPageToken?: string,
    prevPageToken?: string
  ): Observable<{
    items: ISearchItem[];
    nextPageToken?: string;
    prevPageToken?: string;
  }> {
    if (!value.trim())
      return of({
        items: [],
        nextPageToken: '',
        prevPageToken: '',
      });

    let searchParams = new HttpParams().set('q', value);

    if (nextPageToken) {
      searchParams = searchParams.set('pageToken', nextPageToken);
    } else if (prevPageToken) {
      searchParams = searchParams.set('pageToken', prevPageToken);
    }

    return this.http
      .get<ISearchResponse>(this.SEARCH_URL, { params: searchParams })
      .pipe(
        retry(3),
        map(result => {
          console.log(result);
          this.videosId = result.items.map(item => {
            return typeof item.id === 'string' ? item.id : item.id?.videoId;
          });
          return {
            items: result.items,
            nextPageToken: result.nextPageToken,
            prevPageToken: result.prevPageToken,
          };
        }),
        catchError(
          this.handleError<{
            items: ISearchItem[];
            nextPageToken?: string;
            prevPageToken?: string;
          }>('Get videos', { items: [] })
        ),
        concatMap(({ nextPageToken: nextToken, prevPageToken: prevToken }) => {
          const videosParams = new HttpParams().set(
            'id',
            this.videosId.join(',')
          );

          return this.http
            .get<ISearchResponse>(this.VIDEOS_URL, { params: videosParams })
            .pipe(
              retry(3),
              map(response => ({
                items: response.items,
                nextPageToken: nextToken,
                prevPageToken: prevToken,
              })),
              catchError(
                this.handleError<{
                  items: ISearchItem[];
                  nextPageToken?: string;
                  prevPageToken?: string;
                }>('Get videos', { items: [] })
              )
            );
        })
      );
  }

  public getItemById(id: string): Observable<ISearchItem[]> {
    const idParam = new HttpParams().set('id', id);
    return this.http
      .get<ISearchResponse>(this.VIDEOS_URL, { params: idParam })
      .pipe(
        retry(3),
        map(response => response.items),
        catchError(this.handleError<ISearchItem[]>(`Get video by ID ${id}`, []))
      );
  }

  public getCustomCardById(
    id: string
  ): Observable<ICustomCard | ISearchItem | undefined> {
    return this.store.select(CardsSelectors.selectCustomCardById(id));
  }

  private handleError<T>(
    operation = 'operarion',
    result?: T
  ): (error: Error) => Observable<T> {
    return (error: Error): Observable<T> => {
      console.log(`${operation} failed: ${error.message}`);
      return of(result as T);
    };
  }
}
