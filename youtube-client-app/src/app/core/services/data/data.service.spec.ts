import { provideHttpClient } from '@angular/common/http';
import { TestBed } from '@angular/core/testing';
import { provideClientHydration } from '@angular/platform-browser';
import { provideRouter } from '@angular/router';
import { StoreModule } from '@ngrx/store';

import { routes } from '../../../app-routing.module';
import { cardsReducer } from '../../../redux/reducers/cards.reducer';
import { DataService } from './data.service';

describe('DataService', () => {
  let service: DataService;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [
        StoreModule.forRoot({
          cards: cardsReducer,
        }),
      ],
      providers: [
        provideRouter(routes),
        provideClientHydration(),
        provideHttpClient(),
      ],
    });
    service = TestBed.inject(DataService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
