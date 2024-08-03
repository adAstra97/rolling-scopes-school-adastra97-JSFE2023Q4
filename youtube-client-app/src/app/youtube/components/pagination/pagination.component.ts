import { Component, OnInit } from '@angular/core';
import { Store } from '@ngrx/store';
import { take } from 'rxjs/operators';

import { DataService } from '../../../core/services/data/data.service';
import * as YoutubeCardsActions from '../../../redux/actions/youtube-cards.actions';
import * as YoutubeCardsSelectors from '../../../redux/selectors/youtube-cards.selectors';

@Component({
  selector: 'app-pagination',
  standalone: false,
  templateUrl: './pagination.component.html',
  styleUrl: './pagination.component.scss',
})
export class PaginationComponent implements OnInit {
  private searchQuery: string = '';
  private nextPageToken$ = this.store.select(
    YoutubeCardsSelectors.selectNextPageToken
  );
  public currentPage$ = this.store.select(
    YoutubeCardsSelectors.selectCurrentPage
  );
  // public totalLength$ = this.store.select(
  //   YoutubeCardsSelectors.selectCombinedCardsLength
  // );
  public youtubeCards$ = this.store.select(
    YoutubeCardsSelectors.selectYoutubeCards
  );
  public hasMoreVideos$ = this.store.select(
    YoutubeCardsSelectors.selectHasMoreVideos
  );
  public nextPageToken?: string;

  constructor(
    private dataService: DataService,
    private store: Store
  ) {}

  public ngOnInit(): void {
    this.dataService.getSearchQuery().subscribe(query => {
      this.searchQuery = query;
    });

    this.nextPageToken$.subscribe(nextToken => {
      this.nextPageToken = nextToken;
    });
  }

  public fetchNextPageItems(): void {
    if (this.nextPageToken) {
      this.store.dispatch(
        YoutubeCardsActions.fetchSearchResults({
          query: this.searchQuery,
          nextPageToken: this.nextPageToken,
        })
      );
    }
  }

  public loadMoreVideos(direction: 'next' | 'prev') {
    this.currentPage$.pipe(take(1)).subscribe(currentPage => {
      let nextPage = 0;
      if (direction === 'next') {
        this.youtubeCards$.pipe(take(1)).subscribe(youtubeVideos => {
          const totalYouTubeVideos = youtubeVideos.length;
          const startIndex = currentPage * 20;

          if (startIndex >= totalYouTubeVideos) {
            this.fetchNextPageItems();
          }
        });
        nextPage = currentPage + 1;
      } else {
        nextPage = currentPage - 1;
      }

      this.store.dispatch(
        YoutubeCardsActions.setCurrentPage({ page: nextPage })
      );
    });
  }
}
