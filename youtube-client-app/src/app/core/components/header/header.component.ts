import { Component } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';

import { FilterService } from '../../services/filter/filter.service';

@Component({
  selector: 'app-header',
  standalone: false,
  templateUrl: './header.component.html',
  styleUrl: './header.component.scss',
})
export class HeaderComponent {
  public isFilteringVisible: boolean = false;

  constructor(
    private filterService: FilterService,
    private router: Router,
    private route: ActivatedRoute
  ) {}

  public toggleFiltering(): void {
    this.isFilteringVisible = !this.isFilteringVisible;
    this.filterService.resetFilters();

    this.router.events.subscribe(() => {
      const currentUrl = this.router.url;
      if (currentUrl.endsWith('main')) {
        this.isFilteringVisible = !this.isFilteringVisible;
      } else {
        this.isFilteringVisible = false;
      }
    });
  }

  public onFilterValueChange(value: string): void {
    this.filterService.setFilterValue(value);
  }

  public onSortFieldChange(field: string): void {
    this.filterService.setSortField(field);
  }
}
