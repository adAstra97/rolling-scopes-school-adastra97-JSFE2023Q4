import { Component } from '@angular/core';

import { youTubeResponse } from '../../../shared/mocks/mock-response';
import { ISearchItem } from '../../../shared/models/search-item.model';

@Component({
  selector: 'app-header-wrapper',
  standalone: false,
  templateUrl: './header-wrapper.component.html',
  styleUrl: './header-wrapper.component.scss',
})
export class HeaderWrapperComponent {
  public isFilteringVisible: boolean = false;
  public searchResponseList = youTubeResponse.items;
  public searchItems: ISearchItem[] = [];
  public sortField: string = '';
  public sortOrder: 'asc' | 'desc' = 'asc';
  public filterValue: string = '';

  public toggleFiltering() {
    this.isFilteringVisible = !this.isFilteringVisible;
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
