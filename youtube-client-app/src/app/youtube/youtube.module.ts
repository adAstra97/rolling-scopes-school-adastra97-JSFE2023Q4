import { CommonModule } from '@angular/common';
import { NgModule } from '@angular/core';

import { SharedModule } from '../shared/shared.module';
import { CreationCardFormComponent } from './components/creation-card-form/creation-card-form.component';
import { PaginationComponent } from './components/pagination/pagination.component';
import { SearchItemComponent } from './components/search-item/search-item.component';
import { SearchResultsComponent } from './components/search-results/search-results.component';
import { StatisticsComponent } from './components/statistics/statistics/statistics.component';
import { AdminPageComponent } from './pages/admin-page/admin-page.component';
import { DetailedPageComponent } from './pages/detailed-page/detailed-page.component';
import { MainPageComponent } from './pages/main-page/main-page.component';
import { YoutubeRoutingModule } from './youtube-routing.module';

@NgModule({
  declarations: [
    SearchItemComponent,
    SearchResultsComponent,
    StatisticsComponent,
    PaginationComponent,
    CreationCardFormComponent,
    MainPageComponent,
    AdminPageComponent,
    DetailedPageComponent,
  ],
  imports: [CommonModule, SharedModule, YoutubeRoutingModule],
})
export class YoutubeModule {}
