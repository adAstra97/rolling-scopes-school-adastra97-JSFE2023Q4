import { provideHttpClient } from '@angular/common/http';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideClientHydration } from '@angular/platform-browser';
import { provideRouter } from '@angular/router';
import { StoreModule } from '@ngrx/store';

import { routes } from '../../../app-routing.module';
import { cardsReducer } from '../../../redux/reducers/cards.reducer';
import { ToolbarComponent } from './toolbar.component';

describe('HeaderComponent', () => {
  let component: ToolbarComponent;
  let fixture: ComponentFixture<ToolbarComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [
        StoreModule.forRoot({
          cards: cardsReducer,
        }),
      ],
      declarations: [ToolbarComponent],
      providers: [
        provideRouter(routes),
        provideClientHydration(),
        provideHttpClient(),
      ],
    }).compileComponents();

    fixture = TestBed.createComponent(ToolbarComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
