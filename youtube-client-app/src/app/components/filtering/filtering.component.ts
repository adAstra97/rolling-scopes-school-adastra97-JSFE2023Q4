import { NgClass } from '@angular/common';
import { Component, EventEmitter, Input, Output } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';

@Component({
  selector: 'app-filtering',
  standalone: true,
  imports: [MatFormFieldModule, MatInputModule, MatButtonModule, NgClass],
  templateUrl: './filtering.component.html',
  styleUrl: './filtering.component.scss',
})
export class FilteringComponent {
  @Input() isFilteringVisible: boolean = false;
  @Output() sortByDate = new EventEmitter<void>();
  @Output() sortByViews = new EventEmitter<void>();

  onSortByDate() {
    this.sortByDate.emit();
  }

  onSortByViews() {
    this.sortByViews.emit();
  }
}
