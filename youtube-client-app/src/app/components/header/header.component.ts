import { Component } from '@angular/core';
import { MatToolbarModule } from '@angular/material/toolbar';

import { LogoComponent } from './logo/logo.component';
import { SearchFormComponent } from './search-form/search-form.component';

@Component({
  selector: 'app-header',
  standalone: true,
  templateUrl: './header.component.html',
  styleUrl: './header.component.scss',
  imports: [MatToolbarModule, LogoComponent, SearchFormComponent],
})
export class HeaderComponent {}
