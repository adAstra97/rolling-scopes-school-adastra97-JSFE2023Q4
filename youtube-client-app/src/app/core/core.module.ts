import { CommonModule } from '@angular/common';
import { NgModule } from '@angular/core';

import { SharedModule } from '../shared/shared.module';
import { YoutubeModule } from '../youtube/youtube.module';
import { FilteringComponent } from './components/filtering/filtering.component';
import { HeaderComponent } from './components/header/header.component';
import { WrapperComponent } from './components/wrapper/wrapper.component';
import { NotFoundPageComponent } from './pages/not-found-page/not-found-page.component';

@NgModule({
  declarations: [
    FilteringComponent,
    HeaderComponent,
    WrapperComponent,
    NotFoundPageComponent,
  ],
  imports: [CommonModule, SharedModule, YoutubeModule],
  exports: [
    FilteringComponent,
    HeaderComponent,
    WrapperComponent,
    NotFoundPageComponent,
  ],
})
export class CoreModule {}
