import { Location } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { Subscription } from 'rxjs';

import { DataService } from '../../../../core/services/data/data.service';
import { ISearchItem } from '../../../../shared/models/search-item.model';

@Component({
  selector: 'app-detailed-page',
  standalone: false,
  templateUrl: './detailed-page.component.html',
  styleUrl: './detailed-page.component.scss',
})
export class DetailedPageComponent implements OnInit {
  public chosenItem!: ISearchItem;
  private subscription: Subscription | undefined;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private dataService: DataService,
    private location: Location
  ) {}

  private navigateTo404(): void {
    this.router.navigateByUrl('/404');
  }

  public ngOnInit(): void {
    this.subscription = this.route.params.subscribe(params => {
      const chosenItemId = params['id'];

      this.dataService
        .getItemById(chosenItemId)
        .subscribe((items: ISearchItem[]) => {
          const [firstItem] = items;

          if (firstItem) {
            this.chosenItem = firstItem;
          } else {
            this.navigateTo404();
          }
        });
    });
  }

  public goBack(): void {
    this.location.back();
  }

  public changeDateFormat(date: string): string {
    const dateObject = new Date(date);
    const formatter = new Intl.DateTimeFormat('en-US', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });
    return formatter.format(dateObject);
  }
}
