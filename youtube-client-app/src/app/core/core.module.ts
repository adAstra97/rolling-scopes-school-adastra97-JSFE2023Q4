import { CommonModule } from '@angular/common';
import { NgModule } from '@angular/core';

import { SharedModule } from '../shared/shared.module';
import { FilteringComponent } from './components/filtering/filtering.component';
import { HeaderComponent } from './components/header/header.component';
import { HeaderWrapperComponent } from './components/header-wrapper/header-wrapper.component';
import { NotFoundPageComponent } from './pages/not-found-page/not-found-page.component';

@NgModule({
  declarations: [
    FilteringComponent,
    HeaderComponent,
    HeaderWrapperComponent,
    NotFoundPageComponent,
  ],
  imports: [CommonModule, SharedModule],
  exports: [HeaderWrapperComponent, NotFoundPageComponent],
})
export class CoreModule {}
