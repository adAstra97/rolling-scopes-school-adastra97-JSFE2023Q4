import { Injectable } from '@angular/core';
import { Router } from '@angular/router';
import { Store } from '@ngrx/store';
import { BehaviorSubject, Observable } from 'rxjs';

import * as CardsActions from '../../../redux/actions/cards.actions';

@Injectable({
  providedIn: 'root',
})
export class LoginService {
  private isLoggedIn = new BehaviorSubject<boolean>(
    !!localStorage.getItem('loginToken')
  );

  constructor(
    private router: Router,
    private store: Store
  ) {}

  public login(): void {
    localStorage.setItem('loginToken', JSON.stringify(Date.now()));
    this.isLoggedIn.next(true);
    this.router.navigateByUrl('/');
  }

  public logout(): void {
    this.store.dispatch(CardsActions.clearAllState());
    localStorage.removeItem('loginToken');
    this.isLoggedIn.next(false);
    this.router.navigateByUrl('/login');
  }

  public getLoggedIn$(): Observable<boolean> {
    return this.isLoggedIn.asObservable();
  }
}
