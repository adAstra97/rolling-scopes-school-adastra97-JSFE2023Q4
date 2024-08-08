import { provideHttpClient } from '@angular/common/http';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideClientHydration } from '@angular/platform-browser';
import { provideRouter } from '@angular/router';
import { StoreModule } from '@ngrx/store';

import { routes } from '../../../app-routing.module';
import { cardsReducer } from '../../../redux/reducers/cards.reducer';
import { PaginationComponent } from './pagination.component';

describe('PaginationComponent', () => {
  let component: PaginationComponent;
  let fixture: ComponentFixture<PaginationComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [
        StoreModule.forRoot({
          cards: cardsReducer,
        }),
      ],
      declarations: [PaginationComponent],
      providers: [
        provideRouter(routes),
        provideClientHydration(),
        provideHttpClient(),
      ],
    }).compileComponents();

    fixture = TestBed.createComponent(PaginationComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
