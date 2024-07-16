import { Component, EventEmitter, Output } from '@angular/core';
import { Observable } from 'rxjs';

import { DataService } from '../../services/data/data.service';

@Component({
  selector: 'app-header',
  standalone: false,
  templateUrl: './header.component.html',
  styleUrl: './header.component.scss',
})
export class HeaderComponent {
  public searchValue: string = '';

  @Output() toggleFilterEvent = new EventEmitter<void>();

  constructor(private dataService: DataService) {}

  onToggleFiltering() {
    this.toggleFilterEvent.emit();
  }

  onSearch() {
    if (this.searchValue === '') return;

    const searchItems = this.dataService.getSearchItems(this.searchValue);
    if (searchItems instanceof Observable) {
      searchItems.subscribe(items => {
        this.dataService.setSearchItems(items);
      });
    } else {
      this.dataService.setSearchItems(searchItems);
    }
  }
}
