import { Component, Input } from '@angular/core';

import { ICustomCard } from '../../../shared/models/custom-card.model';
import { ISearchItem } from '../../../shared/models/search-item.model';

@Component({
  selector: 'app-search-item',
  standalone: false,
  templateUrl: './search-item.component.html',
  styleUrl: './search-item.component.scss',
})
export class SearchItemComponent {
  @Input() public searchItem!: ISearchItem | ICustomCard;
}
