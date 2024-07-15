import { Component, Input } from '@angular/core';

import { ISearchItem } from '../../models/search-item.model';

@Component({
  selector: 'app-search-results',
  standalone: false,
  templateUrl: './search-results.component.html',
  styleUrl: './search-results.component.scss',
})
export class SearchResultsComponent {
  @Input() searchItems: ISearchItem[] = [];
  @Input() sortField: string = '';
  @Input() sortOrder: 'asc' | 'desc' = 'asc';
  @Input() filterValue: string = '';
}
