import { ComponentFixture, TestBed } from '@angular/core/testing';
import { StoreModule } from '@ngrx/store';

import { cardsReducer } from '../../../redux/reducers/cards.reducer';
import { CreationCardFormComponent } from './creation-card-form.component';

describe('CreationCardFormComponent', () => {
  let component: CreationCardFormComponent;
  let fixture: ComponentFixture<CreationCardFormComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [
        StoreModule.forRoot({
          cards: cardsReducer,
        }),
      ],
      declarations: [CreationCardFormComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(CreationCardFormComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
