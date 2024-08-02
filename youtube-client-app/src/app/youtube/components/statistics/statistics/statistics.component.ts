import { Component, Input } from '@angular/core';

import { ICustomCard } from '../../../../shared/models/custom-card.model';
import { ISearchItem } from '../../../../shared/models/search-item.model';

@Component({
  selector: 'app-statistics',
  standalone: false,
  templateUrl: './statistics.component.html',
  styleUrl: './statistics.component.scss',
})
export class StatisticsComponent {
  @Input() public item!: ISearchItem | ICustomCard;
}
