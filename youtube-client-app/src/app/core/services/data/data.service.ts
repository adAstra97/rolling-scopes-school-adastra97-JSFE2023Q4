import { HttpClient, HttpParams } from '@angular/common/http';
import { Injectable, signal, WritableSignal } from '@angular/core';
import { Store } from '@ngrx/store';
import { firstValueFrom, Observable, of } from 'rxjs';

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
  public selectedItemSignal = signal<ICardItem | null>(null);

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

  public getNextToken(): string {
    return this.nextPageTokenSignal();
  }

  public getNextTokenSignal(): WritableSignal<string> {
    return this.nextPageTokenSignal;
  }

  public async getSearchItems(
    value: string,
    nextPageToken?: string
  ): Promise<void> {
    if (!value.trim()) {
      this.searchItemsSignal.set([]);
      this.nextPageTokenSignal.set('');
      return;
    }

    let searchParams = new HttpParams().set('q', value);

    if (nextPageToken) {
      searchParams = searchParams.set('pageToken', nextPageToken);
    }

    try {
      const searchResponse = await firstValueFrom(
        this.http.get<ISearchResponse>(this.SEARCH_URL, {
          params: searchParams,
        })
      );

      this.videosId = searchResponse!.items.map(item => {
        return typeof item.id === 'string' ? item.id : item.id?.videoId;
      });
      this.nextPageTokenSignal.set(searchResponse!.nextPageToken || '');

      const videosParams = new HttpParams().set('id', this.videosId.join(','));
      const videosResponse = await firstValueFrom(
        this.http.get<ISearchResponse>(this.VIDEOS_URL, {
          params: videosParams,
        })
      );

      this.searchItemsSignal.set(videosResponse!.items);
    } catch (error) {
      this.handleError('Get videos', { items: [] });
    }
  }

  public async getItemById(id: string): Promise<void> {
    const idParam = new HttpParams().set('id', id);
    try {
      const response = await firstValueFrom(
        this.http.get<ISearchResponse>(this.VIDEOS_URL, { params: idParam })
      );
      this.selectedItemSignal.set(response.items[0] || null);
    } catch (error) {
      this.handleError(`Get video by ID ${id}`, null);
    }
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
