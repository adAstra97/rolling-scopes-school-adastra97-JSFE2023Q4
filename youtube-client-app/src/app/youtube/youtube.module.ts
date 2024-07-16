import { CommonModule } from '@angular/common';
import { NgModule } from '@angular/core';

import { SharedModule } from '../shared/shared.module';
import { SearchItemComponent } from './components/search-item/search-item.component';
import { SearchResultsComponent } from './components/search-results/search-results.component';
import { MainPageComponent } from './pages/main-page/main-page.component';
import { FilterByValuePipe } from './pipes/filterByValue/filter-by-value.pipe';
import { SortByPipe } from './pipes/sortBy/sort-by.pipe';
import { YoutubeRoutingModule } from './youtube-routing.module';

@NgModule({
  declarations: [
    SearchItemComponent,
    SearchResultsComponent,
    FilterByValuePipe,
    SortByPipe,
    MainPageComponent,
  ],
  imports: [CommonModule, SharedModule, YoutubeRoutingModule],
  exports: [MainPageComponent],
})
export class YoutubeModule {}
