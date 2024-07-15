import { CommonModule } from '@angular/common';
import { NgModule } from '@angular/core';

import { SharedModule } from '../shared/shared.module';
import { SearchItemComponent } from './components/search-item/search-item.component';
import { SearchResultsComponent } from './components/search-results/search-results.component';
import { MainPageComponent } from './pages/main-page/main-page.component';

@NgModule({
  declarations: [
    SearchItemComponent,
    SearchResultsComponent,
    MainPageComponent,
  ],
  imports: [CommonModule, SharedModule],
  exports: [SearchResultsComponent, MainPageComponent],
})
export class YoutubeModule {}
