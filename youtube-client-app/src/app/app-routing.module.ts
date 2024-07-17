import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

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
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule],
})
export class AppRoutingModule {}
