import { Component } from '@angular/core';
import { Store } from '@ngrx/store';

import * as CardSelectors from '../../../redux/selectors/cards.selectors';

@Component({
  selector: 'app-favorite-results',
  standalone: false,
  templateUrl: './favorite-results.component.html',
  styleUrl: './favorite-results.component.scss',
})
export class FavoriteResultsComponent {
  favoriteCards$ = this.store.select(CardSelectors.selectFavoriteCards);

  constructor(private store: Store) {}
}
