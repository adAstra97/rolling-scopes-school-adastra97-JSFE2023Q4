import { Component } from '@angular/core';

import { FilterService } from '../../services/filter/filter.service';

@Component({
  selector: 'app-header-wrapper',
  standalone: false,
  templateUrl: './header-wrapper.component.html',
  styleUrl: './header-wrapper.component.scss',
})
export class HeaderWrapperComponent {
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
