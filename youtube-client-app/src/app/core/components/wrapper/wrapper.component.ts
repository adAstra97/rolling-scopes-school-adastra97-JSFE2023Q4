import { Component } from '@angular/core';

import { youTubeResponse } from '../../../shared/mocks/mock-response';
import { ISearchItem } from '../../../youtube/models/search-item.model';

@Component({
  selector: 'app-wrapper',
  standalone: false,
  templateUrl: './wrapper.component.html',
  styleUrl: './wrapper.component.scss',
})
export class WrapperComponent {
  public isFilteringVisible: boolean = false;
  public searchResponseList = youTubeResponse.items;
  public searchItems: ISearchItem[] = [];
  public sortField: string = '';
  public sortOrder: 'asc' | 'desc' = 'asc';
  public filterValue: string = '';

  public toggleFiltering() {
    this.isFilteringVisible = !this.isFilteringVisible;
  }

  public onSearchResults(value: string) {
    if (!value.trim()) return;

    this.searchItems = this.searchResponseList.filter((item: ISearchItem) =>
      item.snippet.title.toLowerCase().includes(value.toLowerCase())
    );

    this.sortField = '';
  }

  public onSort(field: string) {
    if (!this.searchItems.length) return;

    if (this.sortField === field) {
      this.sortOrder = this.sortOrder === 'asc' ? 'desc' : 'asc';
    } else {
      this.sortField = field;
      this.sortOrder = 'asc';
    }
  }

  public onFilterByValue(value: string) {
    if (!this.searchItems.length) return;

    this.filterValue = value;
  }
}
