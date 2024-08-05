import { HttpClient, HttpParams } from '@angular/common/http';
import { Injectable, signal } from '@angular/core';
import { Store } from '@ngrx/store';
import { catchError, concatMap, map, Observable, of, retry, tap } from 'rxjs';

import * as CardsSelectors from '../../../redux/selectors/cards.selectors';
import { ICardItem } from '../../../shared/models/card-item.model';
import { ISearchResponse } from '../../../shared/models/search-response.model';

@Injectable({
  providedIn: 'root',
})
export class DataService {
  private readonly SEARCH_URL = 'search';
  private readonly VIDEOS_URL = 'videos';
  private videosId: string[] = [];
  private searchQuerySignal = signal<string>('');
  public searchItemsSignal = signal<ICardItem[]>([]);
  public nextPageTokenSignal = signal<string>('');

  constructor(
    private http: HttpClient,
    private store: Store
  ) {}

  public setSearchQuery(query: string): void {
    this.searchQuerySignal.set(query);
  }

  public getSearchQuery(): string {
    return this.searchQuerySignal();
  }

  public getSearchItems$(value: string, nextPageToken?: string) {
    if (!value.trim()) {
      this.searchItemsSignal.set([]);
      this.nextPageTokenSignal.set('');
    }

    let searchParams = new HttpParams().set('q', value);

    if (nextPageToken) {
      searchParams = searchParams.set('pageToken', nextPageToken);
    }

    return this.http
      .get<ISearchResponse>(this.SEARCH_URL, { params: searchParams })
      .pipe(
        retry(3),
        tap(result => {
          this.videosId = result.items.map(item => {
            return typeof item.id === 'string' ? item.id : item.id?.videoId;
          });
          this.nextPageTokenSignal.set(
            result.nextPageToken ? result.nextPageToken : ''
          );
        }),
        catchError(
          this.handleError<{
            items: ICardItem[];
            nextPageToken?: string;
          }>('Get videos', { items: [] })
        ),
        concatMap(() => {
          const videosParams = new HttpParams().set(
            'id',
            this.videosId.join(',')
          );

          return this.http
            .get<ISearchResponse>(this.VIDEOS_URL, { params: videosParams })
            .pipe(
              retry(3),
              map(response => {
                this.searchItemsSignal.set(response.items);
                return {
                  items: response.items,
                  nextPageToken: this.nextPageTokenSignal(),
                };
              }),
              catchError(
                this.handleError<{
                  items: ICardItem[];
                  nextPageToken?: string;
                }>('Get videos', { items: [] })
              )
            );
        })
      );
  }

  public getItemById$(id: string): Observable<ICardItem[]> {
    const idParam = new HttpParams().set('id', id);
    return this.http
      .get<ISearchResponse>(this.VIDEOS_URL, { params: idParam })
      .pipe(
        retry(3),
        map(response => response.items),
        catchError(this.handleError<ICardItem[]>(`Get video by ID ${id}`, []))
      );
  }

  public getCustomCardById$(id: string): Observable<ICardItem | undefined> {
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
