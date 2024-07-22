import { Component, EventEmitter, Output } from '@angular/core';
import { Router } from '@angular/router';
import { Observable } from 'rxjs';

import { DataService } from '../../services/data/data.service';
import { LoginService } from '../../services/login/login.service';

@Component({
  selector: 'app-toolbar',
  standalone: false,
  templateUrl: './toolbar.component.html',
  styleUrl: './toolbar.component.scss',
})
export class ToolbarComponent {
  public searchValue: string = '';

  @Output() private toggleFilterEvent = new EventEmitter<void>();

  constructor(
    private router: Router,
    private dataService: DataService,
    private loginService: LoginService
  ) {}

  public onToggleFiltering(): void {
    this.toggleFilterEvent.emit();
  }

  public onSearch(): void {
    if (this.searchValue === '') return;

    this.goToHomePage();

    const searchItems = this.dataService.getSearchItems(this.searchValue);
    if (searchItems instanceof Observable) {
      searchItems.subscribe(items => {
        this.dataService.setSearchItems(items);
      });
    } else {
      this.dataService.setSearchItems(searchItems);
    }
  }

  public goToHomePage(): void {
    this.router.navigateByUrl('/');
  }

  public isLoggedIn(): boolean {
    return !!localStorage.getItem('loginToken');
  }

  public logout(): void {
    this.loginService.logout();
  }
}
