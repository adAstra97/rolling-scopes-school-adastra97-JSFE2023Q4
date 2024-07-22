import { CommonModule } from '@angular/common';
import { NgModule } from '@angular/core';
import { ReactiveFormsModule } from '@angular/forms';

import { SharedModule } from '../shared/shared.module';
import { FilteringComponent } from './components/filtering/filtering.component';
import { HeaderComponent } from './components/header/header.component';
import { ToolbarComponent } from './components/toolbar/toolbar.component';
import { NotFoundPageComponent } from './pages/not-found-page/not-found-page.component';

@NgModule({
  declarations: [
    FilteringComponent,
    ToolbarComponent,
    HeaderComponent,
    NotFoundPageComponent,
  ],
  imports: [CommonModule, SharedModule, ReactiveFormsModule],
  exports: [HeaderComponent],
})
export class CoreModule {}
