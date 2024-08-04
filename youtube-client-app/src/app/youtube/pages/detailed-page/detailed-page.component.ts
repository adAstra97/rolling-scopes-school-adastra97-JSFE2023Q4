import { Location } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { Store } from '@ngrx/store';
import { map, Observable, Subscription } from 'rxjs';

import { DataService } from '../../../core/services/data/data.service';
import * as CustomCardsActions from '../../../redux/actions/custom-cards.actions';
import * as YoutubeCardsActions from '../../../redux/actions/youtube-cards.actions';
import * as CardSelectors from '../../../redux/selectors/cards.selectors';
import { ICustomCard } from '../../../shared/models/custom-card.model';
import { ISearchItem } from '../../../shared/models/search-item.model';

@Component({
  selector: 'app-detailed-page',
  standalone: false,
  templateUrl: './detailed-page.component.html',
  styleUrl: './detailed-page.component.scss',
})
export class DetailedPageComponent implements OnInit {
  private favoriteIds$ = this.store.select(
    CardSelectors.selectFavoriteCardsIds
  );
  public chosenItem!: ISearchItem | ICustomCard;
  private subscription: Subscription | undefined;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private dataService: DataService,
    private location: Location,
    private store: Store
  ) {}

  public ngOnInit(): void {
    this.subscription = this.route.params.subscribe(params => {
      const chosenItemId = params['id'];

      this.getItem(chosenItemId).subscribe(item => {
        if (item) {
          this.chosenItem = item;
        } else {
          this.navigateTo404();
        }
      });
    });
  }

  public goBack(): void {
    this.location.back();
  }

  public changeDateFormat(date: string): string {
    const dateObject = new Date(date);
    const formatter = new Intl.DateTimeFormat('en-US', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });
    return formatter.format(dateObject);
  }

  public deleteCard(searchItem: ISearchItem | ICustomCard): void {
    const id = this.getCardId(searchItem);

    this.store.dispatch(
      CustomCardsActions.deleteCustomCard({ customCardId: id })
    );

    this.goBack();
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

  private getItem(
    id: string
  ): Observable<ISearchItem | ICustomCard | undefined> {
    if (this.isCustomCardId(id)) {
      return this.dataService.getCustomCardById(id);
    }
    return this.dataService.getItemById(id).pipe(map(items => items[0]));
  }

  private navigateTo404(): void {
    this.router.navigateByUrl('/404');
  }

  private isCustomCardId(id: string): boolean {
    return id.startsWith('custom');
  }
}
