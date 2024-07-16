import { Component, EventEmitter, Input, Output } from '@angular/core';

@Component({
  selector: 'app-filtering',
  standalone: false,
  templateUrl: './filtering.component.html',
  styleUrl: './filtering.component.scss',
})
export class FilteringComponent {
  @Input() isFilteringVisible: boolean = false;

  @Output() filterValueChange = new EventEmitter<string>();
  @Output() sortFieldChange = new EventEmitter<string>();

  filterValue: string = '';
  sortField: string = 'date';
  sortOrder: 'asc' | 'desc' = 'asc';

  onFilterValueChange(event: Event) {
    if (event.target instanceof HTMLInputElement) {
      this.filterValueChange.emit(event.target.value);
    }
  }

  onSortByDate() {
    this.sortFieldChange.emit('date');
  }

  onSortByViews() {
    this.sortFieldChange.emit('views');
  }
}
