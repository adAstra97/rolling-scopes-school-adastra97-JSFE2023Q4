import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { Observable, tap } from 'rxjs';

import { LoginService } from '../../services/login/login.service';

@Component({
  selector: 'app-filtering',
  standalone: false,
  templateUrl: './filtering.component.html',
  styleUrl: './filtering.component.scss',
})
export class FilteringComponent implements OnInit {
  public inputValue: string = '';

  @Input() public isFilteringVisible: boolean = false;

  @Output() private filterValueChange = new EventEmitter<string>();
  @Output() private sortFieldChange = new EventEmitter<string>();

  constructor(private loginService: LoginService) {}

  ngOnInit(): void {
    this.isLoggedIn$()
      .pipe(
        tap(isLoggedIn => {
          if (!isLoggedIn) {
            this.clearInputValue();
          }
        })
      )
      .subscribe();
  }

  public onFilterValueChange(event: Event): void {
    if (event.target instanceof HTMLInputElement) {
      const value = event.target.value.trim();
      this.inputValue = value;
      this.filterValueChange.emit(value);
    }
  }

  public onSortByDate(): void {
    this.sortFieldChange.emit('date');
  }

  public onSortByViews(): void {
    this.sortFieldChange.emit('views');
  }

  public isLoggedIn$(): Observable<boolean> {
    return this.loginService.getLoggedIn$();
  }

  public clearInputValue(): void {
    this.inputValue = '';
    this.filterValueChange.emit(this.inputValue);
  }
}
