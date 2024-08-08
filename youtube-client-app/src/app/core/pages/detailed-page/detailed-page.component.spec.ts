import { provideHttpClient } from '@angular/common/http';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideClientHydration } from '@angular/platform-browser';
import { provideRouter } from '@angular/router';
import { StoreModule } from '@ngrx/store';

import { routes } from '../../../app-routing.module';
import { cardsReducer } from '../../../redux/reducers/cards.reducer';
import { DetailedPageComponent } from './detailed-page.component';

describe('DetailedPageComponent', () => {
  let component: DetailedPageComponent;
  let fixture: ComponentFixture<DetailedPageComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [
        StoreModule.forRoot({
          cards: cardsReducer,
        }),
      ],
      declarations: [DetailedPageComponent],
      providers: [
        provideRouter(routes),
        provideClientHydration(),
        provideHttpClient(),
      ],
    }).compileComponents();

    fixture = TestBed.createComponent(DetailedPageComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
