import { Component, OnDestroy, OnInit, signal } from '@angular/core';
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
  public filteredItemsSignal = signal<ICardItem[]>([]);
  public searchItemsSignal = signal<ICardItem[]>([]);
  public subscription: Subscription = new Subscription();
  private totalCards$ = this.store.select(
    CardsSelectors.selectYoutubeAndCustomCardsPerPage
  );

  constructor(
    private filterService: FilterService,
    private store: Store
  ) {}

  public ngOnInit(): void {
    this.subscription = this.totalCards$.subscribe(items => {
      this.searchItemsSignal.set(items);
      this.filterItems();
    });

    this.subscription.add(
      this.filterService.getSortField$().subscribe(() => this.filterItems())
    );

    this.subscription.add(
      this.filterService.getFilterValue$().subscribe(() => this.filterItems())
    );
  }

  public ngOnDestroy(): void {
    this.subscription.unsubscribe();
  }

  public filterItems(): void {
    const items = this.searchItemsSignal();
    this.filteredItemsSignal.set(this.filterService.filterItems(items));
  }
}
