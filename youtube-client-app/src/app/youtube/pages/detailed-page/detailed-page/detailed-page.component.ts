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
    private dataService: DataService
  ) {}

  public ngOnInit(): void {
    this.subscription = this.route.params.subscribe(params => {
      const chosenItemId = params['id'];

      const item = this.dataService.getItem(chosenItemId);

      if (item) {
        this.chosenItem = item;
      } else {
        this.navigateTo404();
      }
    });
  }

  private navigateTo404(): void {
    this.router.navigateByUrl('/404');
  }

  public goBack(): void {
    this.router.navigate(['../']);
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

  // public ngOnInit(): void {
  //   const chosenItemId = this.route.snapshot.params['id'];
  //   this.chosenItem = this.dataService.getItem(chosenItemId);
  //   console.log(chosenItemId);
  // }
}
