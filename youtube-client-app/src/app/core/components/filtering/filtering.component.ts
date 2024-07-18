import { Component, EventEmitter, Input, Output } from '@angular/core';

@Component({
  selector: 'app-filtering',
  standalone: false,
  templateUrl: './filtering.component.html',
  styleUrl: './filtering.component.scss',
})
export class FilteringComponent {
  @Input() public isFilteringVisible: boolean = false;

  @Output() private filterValueChange = new EventEmitter<string>();
  @Output() private sortFieldChange = new EventEmitter<string>();

  public onFilterValueChange(event: Event): void {
    if (event.target instanceof HTMLInputElement) {
      this.filterValueChange.emit(event.target.value);
    }
  }

  public onSortByDate(): void {
    this.sortFieldChange.emit('date');
  }

  public onSortByViews(): void {
    this.sortFieldChange.emit('views');
  }

  public isLoggedIn(): boolean {
    return !!localStorage.getItem('loginToken');
  }
}
