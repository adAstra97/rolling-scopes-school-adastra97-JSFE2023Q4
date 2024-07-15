import { CommonModule } from '@angular/common';
import { NgModule } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { MatToolbarModule } from '@angular/material/toolbar';

import { CustomButtonComponent } from './components/custom-button/custom-button.component';
import { ColoredBorderDirective } from './directives/colored-border/colored-border.directive';
import { FilterByValuePipe } from './pipes/filterByValue/filter-by-value.pipe';
import { SortByPipe } from './pipes/sortBy/sort-by.pipe';

const materialModules = [
  MatFormFieldModule,
  MatInputModule,
  MatButtonModule,
  MatToolbarModule,
  MatIconModule,
  MatCardModule,
];

@NgModule({
  declarations: [
    CustomButtonComponent,
    ColoredBorderDirective,
    SortByPipe,
    FilterByValuePipe,
  ],
  imports: [CommonModule, ...materialModules],
  exports: [
    SortByPipe,
    FilterByValuePipe,
    CustomButtonComponent,
    ColoredBorderDirective,
    FormsModule,
    ...materialModules,
  ],
})
export class SharedModule {}
