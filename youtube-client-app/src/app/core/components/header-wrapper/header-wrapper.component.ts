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

  public toggleFiltering() {
    this.isFilteringVisible = !this.isFilteringVisible;
  }

  onFilterValueChange(value: string) {
    this.filterService.setFilterValue(value);
  }

  onSortFieldChange(field: string) {
    this.filterService.setSortField(field);
  }
}
