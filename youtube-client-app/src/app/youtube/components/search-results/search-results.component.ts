import { Component, OnDestroy, OnInit } from '@angular/core';
import { Store } from '@ngrx/store';
import { Observable, Subscription } from 'rxjs';

import { FilterService } from '../../../core/services/filter/filter.service';
import * as YoutubeCardsSelectors from '../../../redux/selectors/youtube-cards.selectors';
import { ISearchItem } from '../../../shared/models/search-item.model';

@Component({
  selector: 'app-search-results',
  standalone: false,
  templateUrl: './search-results.component.html',
  styleUrl: './search-results.component.scss',
})
export class SearchResultsComponent implements OnInit, OnDestroy {
  private searchItems: ISearchItem[] = [];
  private searchResults$?: Observable<ISearchItem[]>;
  private subscription!: Subscription;
  public filteredItems: ISearchItem[] = [];

  constructor(
    private filterService: FilterService,
    private store: Store
  ) {}

  public ngOnInit(): void {
    this.searchResults$ = this.store.select(
      YoutubeCardsSelectors.selectYoutubeCards
    );

    this.subscription = this.searchResults$.subscribe(items => {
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
