import { Component } from '@angular/core';

import { FilterService } from '../../services/filter/filter.service';

@Component({
  selector: 'app-header',
  standalone: false,
  templateUrl: './header.component.html',
  styleUrl: './header.component.scss',
})
export class HeaderComponent {
  public isFilteringVisible: boolean = false;

  constructor(private filterService: FilterService) {}

  public toggleFiltering(): void {
    this.isFilteringVisible = !this.isFilteringVisible;
  }

  public onFilterValueChange(value: string): void {
    this.filterService.setFilterValue(value);
  }

  public onSortFieldChange(field: string): void {
    this.filterService.setSortField(field);
  }
}
