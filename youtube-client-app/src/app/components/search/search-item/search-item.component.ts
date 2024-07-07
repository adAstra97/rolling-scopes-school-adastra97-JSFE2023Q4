import { Component, Input } from '@angular/core';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';

import { ColoredBorderDirective } from '../../../directives/colored-border/colored-border.directive';
import { CustomButtonComponent } from '../../custom-button/custom-button.component';
import { ISearchItem } from '../search-item.model';

@Component({
  selector: 'app-search-item',
  standalone: true,
  imports: [
    MatCardModule,
    MatIconModule,
    CustomButtonComponent,
    ColoredBorderDirective,
  ],
  templateUrl: './search-item.component.html',
  styleUrl: './search-item.component.scss',
})
export class SearchItemComponent {
  @Input() searchItem!: ISearchItem;
}
