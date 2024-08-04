import { CommonModule } from '@angular/common';
import {
  HTTP_INTERCEPTORS,
  provideHttpClient,
  withInterceptorsFromDi,
} from '@angular/common/http';
import { NgModule } from '@angular/core';
import {
  MAT_DATE_LOCALE,
  provideNativeDateAdapter,
} from '@angular/material/core';

import { SharedModule } from '../shared/shared.module';
import { FilteringComponent } from './components/filtering/filtering.component';
import { HeaderComponent } from './components/header/header.component';
import { ToolbarComponent } from './components/toolbar/toolbar.component';
import { ApiInterceptor } from './interceptors/api.interceptor';
import { DetailedPageComponent } from './pages/detailed-page/detailed-page.component';
import { NotFoundPageComponent } from './pages/not-found-page/not-found-page.component';

@NgModule({
  declarations: [
    FilteringComponent,
    ToolbarComponent,
    HeaderComponent,
    NotFoundPageComponent,
    DetailedPageComponent,
  ],
  imports: [CommonModule, SharedModule],
  exports: [HeaderComponent],
  providers: [
    provideHttpClient(withInterceptorsFromDi()),
    {
      provide: HTTP_INTERCEPTORS,
      useClass: ApiInterceptor,
      multi: true,
    },
    provideNativeDateAdapter(),
    { provide: MAT_DATE_LOCALE, useValue: 'en-GB' },
  ],
})
export class CoreModule {}
