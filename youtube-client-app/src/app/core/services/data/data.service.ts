import { HttpClient, HttpParams } from '@angular/common/http';
import { Injectable } from '@angular/core';
import {
  BehaviorSubject,
  catchError,
  concatMap,
  map,
  Observable,
  of,
  retry,
} from 'rxjs';

import { ISearchItem } from '../../../shared/models/search-item.model';
import { ISearchResponse } from '../../../shared/models/search-response.model';

@Injectable({
  providedIn: 'root',
})
export class DataService {
  private searchItems: BehaviorSubject<ISearchItem[]> = new BehaviorSubject<
    ISearchItem[]
  >([]);
  private readonly SEARCH_URL = 'search';
  private readonly VIDEOS_URL = 'videos';
  private videosId: string[] = [];
  private searchString: string = '';

  constructor(private http: HttpClient) {}

  public getSearchItems(value: string): Observable<ISearchItem[]> {
    if (!value.trim()) return of([]);

    this.searchString = value;
    const searchParams = new HttpParams().set('q', this.searchString);

    return this.http
      .get<ISearchResponse>(this.SEARCH_URL, { params: searchParams })
      .pipe(
        retry(3),
        map(result => {
          this.videosId = result.items.map(item => {
            return typeof item.id === 'string' ? item.id : item.id?.videoId;
          });
          return result.items;
        }),
        catchError(this.handleError<ISearchItem[]>('Get videos', [])),
        concatMap(() => {
          const videosParams = new HttpParams().set(
            'id',
            this.videosId.join(',')
          );

          return this.http
            .get<ISearchResponse>(this.VIDEOS_URL, {
              params: videosParams,
            })
            .pipe(
              retry(3),
              map(response => response.items),
              catchError(this.handleError<ISearchItem[]>('Get videos', []))
            );
        })
      );
  }

  public setSearchItems(items: ISearchItem[]): void {
    this.searchItems.next(items);
  }

  public getResultSearchItems(): Observable<ISearchItem[]> {
    return this.searchItems.asObservable();
  }

  public getItemById(id: string) {
    const idParam = new HttpParams().set('id', id);
    return this.http
      .get<ISearchResponse>(this.VIDEOS_URL, { params: idParam })
      .pipe(
        retry(3),
        map(response => response.items),
        catchError(this.handleError<ISearchItem[]>(`Get video by ID ${id}`, []))
      );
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
