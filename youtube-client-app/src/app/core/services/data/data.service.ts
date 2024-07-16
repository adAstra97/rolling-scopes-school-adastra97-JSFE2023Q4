import { Injectable } from '@angular/core';
import { BehaviorSubject, delay, of } from 'rxjs';

import { youTubeResponse } from '../../../shared/mocks/mock-response';
import { ISearchItem } from '../../../shared/models/search-item.model';
import { ISearchResponse } from '../../../shared/models/search-response.model';

@Injectable({
  providedIn: 'root',
})
export class DataService {
  private readonly youtubeResponse: ISearchResponse;
  private searchItems: BehaviorSubject<ISearchItem[]> = new BehaviorSubject<
    ISearchItem[]
  >([]);

  constructor() {
    this.youtubeResponse = youTubeResponse;
  }

  getAllItems() {
    return this.youtubeResponse.items;
  }

  getSearchItems(value: string) {
    if (!value.trim()) return [];

    const items = this.youtubeResponse.items.filter((item: ISearchItem) =>
      item.snippet.title.toLowerCase().includes(value.toLowerCase())
    );

    return of(items).pipe(delay(200));
  }

  setSearchItems(items: ISearchItem[]) {
    this.searchItems.next(items);
  }

  getResultSearchItems() {
    return this.searchItems.asObservable();
  }

  getItem(id: string) {
    return this.youtubeResponse.items.find(
      (item: ISearchItem) => item.id === id
    );
  }
}
