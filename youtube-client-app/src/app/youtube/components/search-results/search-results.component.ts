import { Component, OnDestroy, OnInit } from '@angular/core';
import { Store } from '@ngrx/store';
import { Subscription } from 'rxjs';

import { FilterService } from '../../../core/services/filter/filter.service';
import * as YoutubeCardsSelectors from '../../../redux/selectors/youtube-cards.selectors';
import { ICustomCard } from '../../../shared/models/custom-card.model';
import { ISearchItem } from '../../../shared/models/search-item.model';

@Component({
  selector: 'app-search-results',
  standalone: false,
  templateUrl: './search-results.component.html',
  styleUrl: './search-results.component.scss',
})
export class SearchResultsComponent implements OnInit, OnDestroy {
  private searchItems: (ISearchItem | ICustomCard)[] = [];
  private totalCards$ = this.store.select(
    YoutubeCardsSelectors.selectCombinedCardsPerPage
  );
  private subscription: Subscription = new Subscription();
  public filteredItems: (ISearchItem | ICustomCard)[] = [];

  constructor(
    private filterService: FilterService,
    private store: Store
  ) {}

  public ngOnInit(): void {
    this.subscription = this.totalCards$.subscribe(items => {
      this.searchItems = items;
      this.resetFilter();
    });

    this.subscription.add(
      this.filterService.getSortField().subscribe(() => this.filterItems())
    );

    this.subscription.add(
      this.filterService.getFilterValue().subscribe(() => this.filterItems())
    );

    this.subscription.add(
      this.totalCards$.subscribe(() => {
        this.resetFilter();
      })
    );
  }

  public ngOnDestroy(): void {
    this.subscription.unsubscribe();
  }

  private filterItems(): void {
    this.filteredItems = this.filterService.filterItems(this.searchItems);
  }

  private resetFilter(): void {
    this.filteredItems = this.searchItems;
  }
}
