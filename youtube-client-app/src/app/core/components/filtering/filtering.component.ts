import { Component, EventEmitter, Input, Output } from '@angular/core';
import { Observable } from 'rxjs';

import { LoginService } from '../../services/login/login.service';

@Component({
  selector: 'app-filtering',
  standalone: false,
  templateUrl: './filtering.component.html',
  styleUrl: './filtering.component.scss',
})
export class FilteringComponent {
  @Input() public isFilteringVisible: boolean = false;

  @Output() private filterValueChange = new EventEmitter<string>();
  @Output() private sortFieldChange = new EventEmitter<string>();

  constructor(private loginService: LoginService) {}

  public onFilterValueChange(event: Event): void {
    if (event.target instanceof HTMLInputElement) {
      this.filterValueChange.emit(event.target.value);
    }
  }

  public onSortByDate(): void {
    this.sortFieldChange.emit('date');
  }

  public onSortByViews(): void {
    this.sortFieldChange.emit('views');
  }

  public isLoggedIn(): Observable<boolean> {
    return this.loginService.getLoggedIn();
  }
}
