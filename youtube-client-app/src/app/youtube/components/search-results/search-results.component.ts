import { Component, OnDestroy, OnInit } from '@angular/core';
import { Subscription } from 'rxjs';

import { DataService } from '../../../core/services/data/data.service';
import { FilterService } from '../../../core/services/filter/filter.service';
import { ISearchItem } from '../../../shared/models/search-item.model';

@Component({
  selector: 'app-search-results',
  standalone: false,
  templateUrl: './search-results.component.html',
  styleUrl: './search-results.component.scss',
})
export class SearchResultsComponent implements OnInit, OnDestroy {
  private searchItems: ISearchItem[] = [];
  private subscription!: Subscription;
  public filteredItems: ISearchItem[] = [];

  constructor(
    private dataService: DataService,
    private filterService: FilterService
  ) {}

  public ngOnInit(): void {
    this.subscription = this.dataService
      .getResultSearchItems()
      .subscribe(items => {
        this.searchItems = items;
        this.filterItems();
      });

    this.subscription.add(
      this.filterService.getSortField().subscribe(() => this.filterItems())
    );

    this.subscription.add(
      this.filterService.getFilterValue().subscribe(() => this.filterItems())
    );
  }

  public ngOnDestroy(): void {
    this.subscription.unsubscribe();
  }

  public filterItems(): void {
    this.filteredItems = this.filterService.filterItems(this.searchItems);
  }
}
