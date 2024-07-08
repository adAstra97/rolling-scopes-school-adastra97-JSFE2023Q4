import { Component } from '@angular/core';

import { youTubeResponse } from '../../mocks/mock-response';
import { FilteringComponent } from '../filtering/filtering.component';
import { HeaderComponent } from '../header/header.component';
import { ISearchItem } from '../search/search-item.model';
import { SearchResultsComponent } from '../search/search-results/search-results.component';

@Component({
  selector: 'app-wrapper',
  standalone: true,
  imports: [HeaderComponent, FilteringComponent, SearchResultsComponent],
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

    this.searchItems = this.searchResponseList.filter(item =>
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
