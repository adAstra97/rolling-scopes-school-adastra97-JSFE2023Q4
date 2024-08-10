import { TestBed } from '@angular/core/testing';
import { Router } from '@angular/router';
import { Store } from '@ngrx/store';

import * as CardsActions from '../../../redux/actions/cards.actions';
import { LoginService } from './login.service';

describe('LoginService', () => {
  let service: LoginService;
  let router: Router;
  let store: Store;

  beforeEach(() => {
    const routerMock = {
      navigateByUrl: jest.fn(),
    };

    const storeMock = {
      dispatch: jest.fn(),
    };

    TestBed.configureTestingModule({
      providers: [
        LoginService,
        { provide: Router, useValue: routerMock },
        { provide: Store, useValue: storeMock },
      ],
    });

    service = TestBed.inject(LoginService);
    router = TestBed.inject(Router);
    store = TestBed.inject(Store);
  });

  afterEach(() => {
    localStorage.removeItem('loginToken');
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('should log in and navigate to the home page', () => {
    service.login();

    expect(localStorage.getItem('loginToken')).toBeTruthy();

    service.getLoggedIn$().subscribe(isLoggedIn => {
      expect(isLoggedIn).toBe(true);
    });

    expect(router.navigateByUrl).toHaveBeenCalledWith('/');
  });

  it('should log out, clear state and navigate to the login page', () => {
    localStorage.setItem('loginToken', 'mockToken');

    service.logout();

    expect(store.dispatch).toHaveBeenCalledWith(CardsActions.clearAllState());
    expect(localStorage.getItem('loginToken')).toBeNull();

    service.getLoggedIn$().subscribe(isLoggedIn => {
      expect(isLoggedIn).toBe(false);
    });

    expect(router.navigateByUrl).toHaveBeenCalledWith('/login');
  });

  it('should return the correct logged-in status', () => {
    localStorage.setItem('loginToken', 'mockToken');

    service.getLoggedIn$().subscribe(isLoggedIn => {
      expect(isLoggedIn).toBe(true);
    });

    service.logout();

    service.getLoggedIn$().subscribe(isLoggedIn => {
      expect(isLoggedIn).toBe(false);
    });
  });
});
