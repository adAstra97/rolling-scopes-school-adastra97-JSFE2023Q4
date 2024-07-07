import { Component } from '@angular/core';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';

import { CustomButtonComponent } from '../../custom-button/custom-button.component';

@Component({
  selector: 'app-search-item',
  standalone: true,
  imports: [MatCardModule, MatIconModule, CustomButtonComponent],
  templateUrl: './search-item.component.html',
  styleUrl: './search-item.component.scss',
})
export class SearchItemComponent {}
