import { Component, Input } from '@angular/core';

import { ICardItem } from '../../models/card-item.model';

@Component({
  selector: 'app-statistics',
  standalone: false,
  templateUrl: './statistics.component.html',
  styleUrl: './statistics.component.scss',
})
export class StatisticsComponent {
  @Input() public item!: ICardItem;
}
