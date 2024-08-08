import { ComponentFixture, TestBed } from '@angular/core/testing';
import { StoreModule } from '@ngrx/store';

import { cardsReducer } from '../../../redux/reducers/cards.reducer';
import { FavoriteResultsComponent } from './favorite-results.component';

describe('FavoriteResultsComponent', () => {
  let component: FavoriteResultsComponent;
  let fixture: ComponentFixture<FavoriteResultsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [
        StoreModule.forRoot({
          cards: cardsReducer,
        }),
      ],
      declarations: [FavoriteResultsComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(FavoriteResultsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeDefined();
  });
});
