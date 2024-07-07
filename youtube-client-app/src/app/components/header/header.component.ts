import { Component, EventEmitter, Output } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { MatToolbarModule } from '@angular/material/toolbar';

import { CustomButtonComponent } from '../custom-button/custom-button.component';

@Component({
  selector: 'app-header',
  standalone: true,
  templateUrl: './header.component.html',
  styleUrl: './header.component.scss',
  imports: [
    MatToolbarModule,
    MatIconModule,
    MatCardModule,
    MatFormFieldModule,
    MatInputModule,
    FormsModule,
    CustomButtonComponent,
  ],
})
export class HeaderComponent {
  public searchValue: string = '';

  @Output() toggleFilterEvent = new EventEmitter<void>();
  @Output() searchEvent = new EventEmitter<string>();

  onToggleFiltering() {
    this.toggleFilterEvent.emit();
  }

  onSearch() {
    this.searchEvent.emit(this.searchValue);
  }
}
