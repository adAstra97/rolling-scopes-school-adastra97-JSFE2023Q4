import { Injectable } from '@angular/core';
import { Router } from '@angular/router';
import { BehaviorSubject, Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class LoginService {
  private isLoggedIn = new BehaviorSubject<boolean>(false);

  constructor(private router: Router) {}

  public checkLogin(): void {
    const loginToken = localStorage.getItem('loginToken');
    if (loginToken) {
      this.isLoggedIn.next(true);
    }
  }

  public login(): void {
    localStorage.setItem('loginToken', JSON.stringify(Date.now()));
    this.isLoggedIn.next(true);
    this.router.navigateByUrl('/');
  }

  public logout(): void {
    localStorage.removeItem('loginToken');
    this.isLoggedIn.next(false);
    this.router.navigateByUrl('/login');
  }

  public getLoggedIn(): Observable<boolean> {
    this.checkLogin();
    return this.isLoggedIn.asObservable();
  }
}
