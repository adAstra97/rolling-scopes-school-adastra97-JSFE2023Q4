import { Component, EventEmitter, OnInit, Output } from '@angular/core';
import { FormControl } from '@angular/forms';
import { Router } from '@angular/router';
import { Store } from '@ngrx/store';
import {
  debounceTime,
  distinctUntilChanged,
  EMPTY,
  filter,
  Observable,
  switchMap,
  tap,
} from 'rxjs';

import * as YoutubeCardsActions from '../../../redux/actions/youtube-cards.actions';
import { DataService } from '../../services/data/data.service';
import { FilterService } from '../../services/filter/filter.service';
import { LoginService } from '../../services/login/login.service';

@Component({
  selector: 'app-toolbar',
  standalone: false,
  templateUrl: './toolbar.component.html',
  styleUrl: './toolbar.component.scss',
})
export class ToolbarComponent implements OnInit {
  public currentUrl: string = '';
  public seachInput = new FormControl<string | null>({
    value: '',
    disabled: true,
  });

  @Output() private toggleFilterEvent = new EventEmitter<void>();

  constructor(
    private router: Router,
    private loginService: LoginService,
    private dataService: DataService,
    private filterService: FilterService,
    private store: Store
  ) {}

  public ngOnInit(): void {
    this.changeInputState();
    this.handleInputValue();
    this.trackCurrentRoute();
  }

  public onToggleFiltering(): void {
    this.toggleFilterEvent.emit();
  }

  public goToHomePage(): void {
    this.filterService.resetFilters();
    this.router.navigateByUrl('/');
  }

  public goToAdminPage(): void {
    this.router.navigateByUrl('main/admin');
  }

  public goToFavoritePage(): void {
    this.router.navigateByUrl('favorite');
  }

  public isLoggedIn$(): Observable<boolean> {
    return this.loginService.getLoggedIn$();
  }

  public logout(): void {
    this.loginService.logout();
  }

  private handleInputValue(): void {
    this.isLoggedIn$()
      .pipe(
        switchMap(isLoggedIn => {
          if (isLoggedIn) {
            return this.seachInput.valueChanges.pipe(
              filter(value => {
                return (
                  typeof value === 'string' &&
                  value.length >= 3 &&
                  value.trim().length > 0
                );
              }),
              debounceTime(500),
              distinctUntilChanged(),
              tap(value => {
                if (this.router.url !== '/main') {
                  this.goToHomePage();
                }
                if (value !== null) {
                  this.dataService.setSearchQuery(value);
                  this.store.dispatch(
                    YoutubeCardsActions.clearAndFetchSearchResults({
                      query: value,
                    })
                  );
                  this.filterService.resetFilters();
                }
              }),
              switchMap(() => EMPTY)
            );
          }
          return EMPTY;
        })
      )
      .subscribe();
  }

  private changeInputState(): void {
    this.isLoggedIn$().subscribe(isLoggedIn => {
      if (isLoggedIn) {
        this.seachInput.enable();
      } else {
        this.seachInput.disable();
        this.resetSearchInput();
      }
    });
  }

  private resetSearchInput(): void {
    this.seachInput.setValue('');
  }

  private trackCurrentRoute(): void {
    this.router.events.subscribe(() => {
      this.currentUrl = this.router.url;
    });
  }
}
