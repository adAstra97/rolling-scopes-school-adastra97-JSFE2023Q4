import { Component, Input } from '@angular/core';
import { Store } from '@ngrx/store';

import * as CustomCardsActions from '../../../redux/actions/custom-cards.actions';
import { ICustomCard } from '../../../shared/models/custom-card.model';
import { ISearchItem } from '../../../shared/models/search-item.model';

@Component({
  selector: 'app-search-item',
  standalone: false,
  templateUrl: './search-item.component.html',
  styleUrl: './search-item.component.scss',
})
export class SearchItemComponent {
  @Input() public searchItem!: ISearchItem | ICustomCard;

  constructor(private store: Store) {}

  public deleteCard(searchItem: ISearchItem | ICustomCard): void {
    const id =
      typeof searchItem.id === 'string' ? searchItem.id : searchItem.id.videoId;
    this.store.dispatch(
      CustomCardsActions.deleteCustomCard({ customCardId: id })
    );
  }
}
