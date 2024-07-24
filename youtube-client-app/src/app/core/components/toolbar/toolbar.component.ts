import { Component, EventEmitter, OnInit, Output } from '@angular/core';
import { FormControl } from '@angular/forms';
import { Router } from '@angular/router';
import { debounceTime, distinctUntilChanged, filter, Observable } from 'rxjs';

import { DataService } from '../../services/data/data.service';
import { LoginService } from '../../services/login/login.service';

@Component({
  selector: 'app-toolbar',
  standalone: false,
  templateUrl: './toolbar.component.html',
  styleUrl: './toolbar.component.scss',
})
export class ToolbarComponent implements OnInit {
  public seachInput: FormControl = new FormControl();

  @Output() private toggleFilterEvent = new EventEmitter<void>();

  constructor(
    private router: Router,
    private dataService: DataService,
    private loginService: LoginService
  ) {}

  public ngOnInit(): void {
    this.handleInputValue();
  }

  public onToggleFiltering(): void {
    this.toggleFilterEvent.emit();
  }

  public onSearch(value: string): void {
    if (!value.trim()) return;

    if (this.router.url !== '/main') {
      this.goToHomePage();
    }

    const searchItems = this.dataService.getSearchItems(value);
    searchItems.subscribe(items => {
      this.dataService.setSearchItems(items);
    });
  }

  public goToHomePage(): void {
    this.router.navigateByUrl('/');
  }

  public isLoggedIn(): Observable<boolean> {
    return this.loginService.getLoggedIn();
  }

  public logout(): void {
    this.loginService.logout();
  }

  private handleInputValue() {
    this.seachInput.valueChanges
      .pipe(
        filter(value => value.length >= 3),
        debounceTime(500),
        distinctUntilChanged()
      )
      .subscribe(value => this.onSearch(value));
  }
}
