import { Component } from '@angular/core';

import { HeaderComponent } from '../header/header.component';
import { SortingComponent } from '../sorting/sorting.component';

@Component({
  selector: 'app-wrapper',
  standalone: true,
  imports: [HeaderComponent, SortingComponent],
  templateUrl: './wrapper.component.html',
  styleUrl: './wrapper.component.scss',
})
export class WrapperComponent {}
