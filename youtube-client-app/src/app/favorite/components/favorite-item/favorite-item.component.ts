import { Component, Input } from '@angular/core';
import { Store } from '@ngrx/store';

import * as YoutubeCardsActions from '../../../redux/actions/youtube-cards.actions';
import * as CardSelectors from '../../../redux/selectors/cards.selectors';
import { ICustomCard } from '../../../shared/models/custom-card.model';
import { ISearchItem } from '../../../shared/models/search-item.model';

@Component({
  selector: 'app-favorite-item',
  standalone: false,
  templateUrl: './favorite-item.component.html',
  styleUrl: './favorite-item.component.scss',
})
export class FavoriteItemComponent {
  private favoriteIds$ = this.store.select(
    CardSelectors.selectFavoriteCardsIds
  );

  @Input() public favoriteItem!: ISearchItem | ICustomCard;

  constructor(private store: Store) {}

  public toggleFavorite(favoriteItem: ISearchItem | ICustomCard): void {
    const id = this.getCardId(favoriteItem);
    this.store.dispatch(YoutubeCardsActions.toggleFavorite({ cardId: id }));
  }

  public isFavorite(favoriteItem: ISearchItem | ICustomCard): boolean {
    let isFav = false;
    const id = this.getCardId(favoriteItem);
    this.favoriteIds$.subscribe(favoriteIds => {
      isFav = favoriteIds.includes(id);
    });
    return isFav;
  }

  private getCardId(favoriteItem: ISearchItem | ICustomCard): string {
    return typeof favoriteItem.id === 'string'
      ? favoriteItem.id
      : favoriteItem.id.videoId;
  }
}
