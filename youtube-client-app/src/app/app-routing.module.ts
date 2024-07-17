import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

import { NotFoundPageComponent } from './core/pages/not-found-page/not-found-page.component';

const routes: Routes = [
  {
    path: '',
    redirectTo: 'main',
    pathMatch: 'full',
  },
  {
    path: 'main',
    title: 'Home page',
    loadChildren: () =>
      import('./youtube/youtube.module').then(m => m.YoutubeModule),
    // canActive: [];
  },
  {
    path: 'login',
    title: 'Login page',
    loadChildren: () => import('./auth/auth.module').then(m => m.AuthModule),
    // canActive: [];
  },
  {
    path: '**',
    title: 'Not found :(',
    component: NotFoundPageComponent,
  },
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule],
})
export class AppRoutingModule {}
