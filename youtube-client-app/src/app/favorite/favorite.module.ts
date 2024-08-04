import { CommonModule } from '@angular/common';
import { NgModule } from '@angular/core';

import { SharedModule } from '../shared/shared.module';
import { FavoriteItemComponent } from './components/favorite-item/favorite-item.component';
import { FavoriteResultsComponent } from './components/favorite-results/favorite-results.component';
import { FavoriteRoutingModule } from './favorite-routing.module';
import { FavoritePageComponent } from './pages/favorite-page/favorite-page.component';

@NgModule({
  declarations: [
    FavoriteItemComponent,
    FavoriteResultsComponent,
    FavoritePageComponent,
  ],
  imports: [CommonModule, SharedModule, FavoriteRoutingModule],
})
export class FavoriteModule {}
