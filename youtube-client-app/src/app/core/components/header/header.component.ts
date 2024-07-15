import { Component, EventEmitter, Output } from '@angular/core';

@Component({
  selector: 'app-header',
  standalone: false,
  templateUrl: './header.component.html',
  styleUrl: './header.component.scss',
})
export class HeaderComponent {
  public searchValue: string = '';

  @Output() toggleFilterEvent = new EventEmitter<void>();
  @Output() searchEvent = new EventEmitter<string>();

  onToggleFiltering() {
    this.toggleFilterEvent.emit();
  }

  onSearch() {
    this.searchEvent.emit(this.searchValue);
  }
}
