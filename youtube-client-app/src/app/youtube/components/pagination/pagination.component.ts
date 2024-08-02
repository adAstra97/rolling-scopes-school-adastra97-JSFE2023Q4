import { Component, OnInit } from '@angular/core';
import { Store } from '@ngrx/store';
import { Observable } from 'rxjs';

import { DataService } from '../../../core/services/data/data.service';
import { fetchSearchResults } from '../../../redux/actions/youtube-cards.actions';
import * as YoutubeCardsSelectors from '../../../redux/selectors/youtube-cards.selectors';

@Component({
  selector: 'app-pagination',
  standalone: false,
  templateUrl: './pagination.component.html',
  styleUrl: './pagination.component.scss',
})
export class PaginationComponent implements OnInit {
  private searchQuery: string = '';
  private nextPageToken$!: Observable<string | undefined>;
  private prevPageToken$!: Observable<string | undefined>;
  public nextPageToken?: string;
  public prevPageToken?: string;

  constructor(
    private dataService: DataService,
    private store: Store
  ) {}

  public ngOnInit(): void {
    this.dataService.getSearchQuery().subscribe(query => {
      this.searchQuery = query;
    });

    this.prevPageToken$ = this.store.select(
      YoutubeCardsSelectors.selectPrevPageToken
    );

    this.prevPageToken$.subscribe(prevToken => {
      this.prevPageToken = prevToken;
    });

    this.nextPageToken$ = this.store.select(
      YoutubeCardsSelectors.selectNextPageToken
    );

    this.nextPageToken$.subscribe(nextToken => {
      this.nextPageToken = nextToken;
    });
  }

  private dispatchSearchResults(token: string | undefined): void {
    if (token) {
      this.store.dispatch(
        fetchSearchResults({
          query: this.searchQuery,
          nextPageToken: token,
        })
      );
    }
  }

  public goToNextPage(): void {
    this.dispatchSearchResults(this.nextPageToken);
  }

  public goToPreviousPage(): void {
    this.dispatchSearchResults(this.prevPageToken);
  }
}
