import { Injectable } from '@angular/core';
import {
  ActivatedRouteSnapshot,
  CanActivate,
  Router,
  RouterStateSnapshot,
  UrlTree,
} from '@angular/router';

@Injectable({
  providedIn: 'root',
})
export class AuthGuard implements CanActivate {
  constructor(private router: Router) {}

  canActivate(
    route: ActivatedRouteSnapshot,
    state: RouterStateSnapshot
  ): boolean | UrlTree {
    const loginToken = localStorage.getItem('loginToken');

    switch (state.url) {
      case '/login':
        return loginToken ? this.router.createUrlTree(['/']) : true;
      default:
        return loginToken ? true : this.router.createUrlTree(['/login']);
    }
  }
}
