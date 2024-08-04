import { Component, Input } from '@angular/core';
import { Store } from '@ngrx/store';

import * as CustomCardsActions from '../../../redux/actions/custom-cards.actions';
import * as YoutubeCardsActions from '../../../redux/actions/youtube-cards.actions';
import * as CardSelectors from '../../../redux/selectors/cards.selectors';
import { ICustomCard } from '../../../shared/models/custom-card.model';
import { ISearchItem } from '../../../shared/models/search-item.model';

@Component({
  selector: 'app-search-item',
  standalone: false,
  templateUrl: './search-item.component.html',
  styleUrl: './search-item.component.scss',
})
export class SearchItemComponent {
  private favoriteIds$ = this.store.select(
    CardSelectors.selectFavoriteCardsIds
  );

  @Input() public searchItem!: ISearchItem | ICustomCard;

  constructor(private store: Store) {}

  public deleteCard(searchItem: ISearchItem | ICustomCard): void {
    const id = this.getCardId(searchItem);

    this.store.dispatch(
      CustomCardsActions.deleteCustomCard({ customCardId: id })
    );
  }

  public toggleFavorite(searchItem: ISearchItem | ICustomCard): void {
    const id = this.getCardId(searchItem);
    this.store.dispatch(YoutubeCardsActions.toggleFavorite({ cardId: id }));
  }

  public isFavorite(searchItem: ISearchItem | ICustomCard): boolean {
    let isFav = false;
    const id = this.getCardId(searchItem);
    this.favoriteIds$.subscribe(favoriteIds => {
      isFav = favoriteIds.includes(id);
    });
    return isFav;
  }

  private getCardId(searchItem: ISearchItem | ICustomCard): string {
    return typeof searchItem.id === 'string'
      ? searchItem.id
      : searchItem.id.videoId;
  }
}
