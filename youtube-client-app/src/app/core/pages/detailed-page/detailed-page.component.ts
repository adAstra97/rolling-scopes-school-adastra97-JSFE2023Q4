import { Location } from '@angular/common';
import { Component, OnDestroy, OnInit, signal } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { Store } from '@ngrx/store';
import { from, map, Observable, Subscription } from 'rxjs';

import * as CustomCardsActions from '../../../redux/actions/custom-cards.actions';
import * as YoutubeCardsActions from '../../../redux/actions/youtube-cards.actions';
import * as CardSelectors from '../../../redux/selectors/cards.selectors';
import { ICardItem } from '../../../shared/models/card-item.model';
import { DataService } from '../../services/data/data.service';

@Component({
  selector: 'app-detailed-page',
  standalone: false,
  templateUrl: './detailed-page.component.html',
  styleUrl: './detailed-page.component.scss',
})
export class DetailedPageComponent implements OnInit, OnDestroy {
  private favoriteIds$ = this.store.select(
    CardSelectors.selectFavoriteCardsIds
  );
  public chosenItemSignal = signal<ICardItem | undefined>(undefined);
  public newFormatDateSignal = signal<string>('');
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

      this.getItem$(chosenItemId).subscribe(item => {
        if (item) {
          this.chosenItemSignal.set(item);
          this.newFormatDateSignal.set(
            this.changeDateFormat(item.snippet.publishedAt)
          );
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

  public deleteCard(searchItem: ICardItem): void {
    const id = this.getCardId(searchItem);

    this.store.dispatch(
      CustomCardsActions.deleteCustomCard({ customCardId: id })
    );

    this.goBack();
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

  public ngOnDestroy(): void {
    this.subscription?.unsubscribe();
  }

  private getCardId(searchItem: ICardItem): string {
    return typeof searchItem.id === 'string'
      ? searchItem.id
      : searchItem.id.videoId;
  }

  private getItem$(id: string): Observable<ICardItem | undefined> {
    if (this.isCustomCardId(id)) {
      return this.dataService.getCustomCardById$(id);
    }

    return from(this.dataService.getItemById(id)).pipe(
      map(() => this.dataService.selectedItemSignal() || undefined)
    );
  }

  private navigateTo404(): void {
    this.router.navigateByUrl('/404');
  }

  private isCustomCardId(id: string): boolean {
    return id.startsWith('custom');
  }
}
