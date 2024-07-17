import { Injectable } from '@angular/core';
import { BehaviorSubject, delay, Observable, of } from 'rxjs';

import { youTubeResponse } from '../../../shared/mocks/mock-response';
import { ISearchItem } from '../../../shared/models/search-item.model';
import { ISearchResponse } from '../../../shared/models/search-response.model';

@Injectable({
  providedIn: 'root',
})
export class DataService {
  private readonly youtubeResponse: ISearchResponse = youTubeResponse;
  private searchItems: BehaviorSubject<ISearchItem[]> = new BehaviorSubject<
    ISearchItem[]
  >([]);

  public getAllItems(): ISearchItem[] {
    return this.youtubeResponse.items;
  }

  public getSearchItems(value: string): Observable<ISearchItem[]> | never[] {
    if (!value.trim()) return [];

    const items = this.youtubeResponse.items.filter((item: ISearchItem) =>
      item.snippet.title.toLowerCase().includes(value.toLowerCase())
    );

    return of(items).pipe(delay(200));
  }

  public setSearchItems(items: ISearchItem[]): void {
    this.searchItems.next(items);
  }

  public getResultSearchItems(): Observable<ISearchItem[]> {
    return this.searchItems.asObservable();
  }

  public getItem(id: string): ISearchItem | undefined {
    return this.youtubeResponse.items.find(
      (item: ISearchItem) => item.id === id
    );
  }
}
