import { NgFor } from '@angular/common';
import { Component, Input } from '@angular/core';

import { FilterByValuePipe } from '../../../pipes/filterByValue/filter-by-value.pipe';
import { SortByPipe } from '../../../pipes/sortBy/sort-by.pipe';
import { ISearchItem } from '../search-item.model';
import { SearchItemComponent } from '../search-item/search-item.component';

@Component({
  selector: 'app-search-results',
  standalone: true,
  imports: [NgFor, SearchItemComponent, SortByPipe, FilterByValuePipe],
  templateUrl: './search-results.component.html',
  styleUrl: './search-results.component.scss',
})
export class SearchResultsComponent {
  @Input() searchItems: ISearchItem[] = [];
  @Input() sortField: string = '';
  @Input() sortOrder: 'asc' | 'desc' = 'asc';
  @Input() filterValue: string = '';
}
