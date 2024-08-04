import { CommonModule } from '@angular/common';
import { NgModule } from '@angular/core';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { MatSnackBarModule } from '@angular/material/snack-bar';
import { MatToolbarModule } from '@angular/material/toolbar';

import { CustomButtonComponent } from './components/custom-button/custom-button.component';
import { StatisticsComponent } from './components/statistics/statistics.component';
import { ColoredBorderDirective } from './directives/colored-border/colored-border.directive';

const materialModules = [
  MatFormFieldModule,
  MatInputModule,
  MatButtonModule,
  MatToolbarModule,
  MatIconModule,
  MatCardModule,
  MatDatepickerModule,
  MatSnackBarModule,
];

@NgModule({
  declarations: [
    CustomButtonComponent,
    StatisticsComponent,
    ColoredBorderDirective,
  ],
  imports: [CommonModule, ...materialModules],
  exports: [
    CustomButtonComponent,
    StatisticsComponent,
    ColoredBorderDirective,
    FormsModule,
    ReactiveFormsModule,
    ...materialModules,
  ],
})
export class SharedModule {}
