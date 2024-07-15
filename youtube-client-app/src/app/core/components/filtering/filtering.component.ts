import { Component, EventEmitter, Input, Output } from '@angular/core';

@Component({
  selector: 'app-filtering',
  standalone: false,
  templateUrl: './filtering.component.html',
  styleUrl: './filtering.component.scss',
})
export class FilteringComponent {
  @Input() isFilteringVisible: boolean = false;
  @Output() sortByDate = new EventEmitter<void>();
  @Output() sortByViews = new EventEmitter<void>();
  @Output() filterByValue = new EventEmitter<string>();

  onSortByDate() {
    this.sortByDate.emit();
  }

  onSortByViews() {
    this.sortByViews.emit();
  }

  onFilterByValue(event: Event) {
    if (event.target instanceof HTMLInputElement) {
      this.filterByValue.emit(event.target.value);
    }
  }
}
