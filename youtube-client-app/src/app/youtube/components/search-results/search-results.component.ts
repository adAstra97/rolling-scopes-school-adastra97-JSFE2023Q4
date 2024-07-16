import { Component, OnDestroy, OnInit } from '@angular/core';
import { Subscription } from 'rxjs';

import { DataService } from '../../../core/services/data.service';
import { ISearchItem } from '../../../shared/models/search-item.model';

@Component({
  selector: 'app-search-results',
  standalone: false,
  templateUrl: './search-results.component.html',
  styleUrl: './search-results.component.scss',
})
export class SearchResultsComponent implements OnInit, OnDestroy {
  searchItems: ISearchItem[] = [];
  private subscription!: Subscription;

  constructor(private dataService: DataService) {}

  ngOnInit() {
    this.subscription = this.dataService
      .getResultSearchItems()
      .subscribe(items => {
        this.searchItems = items;

        console.log(items);
      });
  }

  ngOnDestroy() {
    this.subscription.unsubscribe();
  }
}
