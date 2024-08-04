import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

import { DetailedPageComponent } from '../core/pages/detailed-page/detailed-page.component';
import { FavoritePageComponent } from './pages/favorite-page/favorite-page.component';

const routes: Routes = [
  {
    path: '',
    component: FavoritePageComponent,
  },
  {
    path: ':id',
    component: DetailedPageComponent,
  },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class FavoriteRoutingModule {}
