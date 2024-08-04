import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';

import { ICardItem } from '../../../shared/models/card-item.model';

@Injectable({
  providedIn: 'root',
})
export class FilterService {
  private filterValue = new BehaviorSubject<string>('');
  private sortField = new BehaviorSubject<string>('');
  private sortOrder = new BehaviorSubject<'asc' | 'desc'>('asc');
  private sortOrders: { [key: string]: 'asc' | 'desc' } = {
    date: 'asc',
    views: 'asc',
  };

  public filterItems(items: ICardItem[]): ICardItem[] {
    if (items.length === 0) return [];

    return this.filterByValue(items).sort((a, b) => this.sortBy(a, b));
  }

  public getFilterValue(): Observable<string> {
    return this.filterValue.asObservable();
  }

  public getSortField(): Observable<string> {
    return this.sortField.asObservable();
  }

  public setFilterValue(value: string): void {
    this.filterValue.next(value);
  }

  public setSortField(field: string): void {
    this.toggleSortOrder(field);
    this.sortField.next(field);
  }

  private toggleSortOrder(field: string): void {
    this.sortOrders[field] = this.sortOrders[field] === 'asc' ? 'desc' : 'asc';
    this.sortOrder.next(this.sortOrders[field]);
  }

  private filterByValue(items: ICardItem[]): ICardItem[] {
    const filterValue = this.filterValue.value;
    return items.filter(item =>
      item.snippet.title.toLowerCase().includes(filterValue.toLowerCase())
    );
  }

  private sortBy(a: ICardItem, b: ICardItem): number {
    const sortField = this.sortField.value;
    const sortOrder = this.sortOrder.value;

    if (sortField === 'date') {
      const timeDifference =
        new Date(a.snippet.publishedAt).getTime() -
        new Date(b.snippet.publishedAt).getTime();

      return sortOrder === 'asc' ? timeDifference : -timeDifference;
    }

    const viewsDifference = +a.statistics.viewCount - +b.statistics.viewCount;

    return sortOrder === 'asc' ? viewsDifference : -viewsDifference;
  }
}
