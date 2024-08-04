import { Component, OnDestroy, OnInit } from '@angular/core';
import { Store } from '@ngrx/store';
import { Subscription } from 'rxjs';

import { FilterService } from '../../../core/services/filter/filter.service';
import * as CardsSelectors from '../../../redux/selectors/cards.selectors';
import { ICardItem } from '../../../shared/models/card-item.model';

@Component({
  selector: 'app-search-results',
  standalone: false,
  templateUrl: './search-results.component.html',
  styleUrl: './search-results.component.scss',
})
export class SearchResultsComponent implements OnInit, OnDestroy {
  private searchItems: ICardItem[] = [];
  private totalCards$ = this.store.select(
    CardsSelectors.selectYoutubeAndCustomCardsPerPage
  );
  private subscription: Subscription = new Subscription();
  public filteredItems: ICardItem[] = [];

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
