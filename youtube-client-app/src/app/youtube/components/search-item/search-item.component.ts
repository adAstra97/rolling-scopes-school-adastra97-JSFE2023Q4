import { Component, Input, OnInit } from '@angular/core';
import { Store } from '@ngrx/store';

import * as CustomCardsActions from '../../../redux/actions/custom-cards.actions';
import * as YoutubeCardsActions from '../../../redux/actions/youtube-cards.actions';
import * as CardSelectors from '../../../redux/selectors/cards.selectors';
import { ICardItem } from '../../../shared/models/card-item.model';

@Component({
  selector: 'app-search-item',
  standalone: false,
  templateUrl: './search-item.component.html',
  styleUrl: './search-item.component.scss',
})
export class SearchItemComponent implements OnInit {
  public imageUrl: string = '';
  private favoriteIds$ = this.store.select(
    CardSelectors.selectFavoriteCardsIds
  );

  @Input() public searchItem!: ICardItem;

  constructor(private store: Store) {}

  public ngOnInit(): void {
    this.imageUrl = this.searchItem.snippet.thumbnails.medium.url;
  }

  public deleteCard(searchItem: ICardItem): void {
    const id = this.getCardId(searchItem);

    this.store.dispatch(
      CustomCardsActions.deleteCustomCard({ customCardId: id })
    );
  }

  public toggleFavorite(searchItem: ICardItem): void {
    const id = this.getCardId(searchItem);
    this.store.dispatch(YoutubeCardsActions.toggleFavorite({ cardId: id }));
  }

  public isFavorite(searchItem: ICardItem): boolean {
    let isFav = false;
    const id = this.getCardId(searchItem);
    this.favoriteIds$.subscribe(favoriteIds => {
      isFav = favoriteIds.includes(id);
    });
    return isFav;
  }

  private getCardId(searchItem: ICardItem): string {
    return typeof searchItem.id === 'string'
      ? searchItem.id
      : searchItem.id.videoId;
  }
}
