import { Component } from '@angular/core';

import { FilteringComponent } from '../filtering/filtering.component';
import { HeaderComponent } from '../header/header.component';

@Component({
  selector: 'app-wrapper',
  standalone: true,
  imports: [HeaderComponent, FilteringComponent],
  templateUrl: './wrapper.component.html',
  styleUrl: './wrapper.component.scss',
})
export class WrapperComponent {
  public isFilteringVisible: boolean = false;

  public toggleFiltering() {
    this.isFilteringVisible = !this.isFilteringVisible;
  }
}
