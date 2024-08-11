import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { By } from '@angular/platform-browser';
import { Router } from '@angular/router';
import { StoreModule } from '@ngrx/store';
import { BehaviorSubject, of } from 'rxjs';

import { cardsReducer } from '../../../redux/reducers/cards.reducer';
import { ToolbarComponent } from './toolbar.component';

describe('HeaderComponent', () => {
  let component: ToolbarComponent;
  let fixture: ComponentFixture<ToolbarComponent>;
  let router: Router;

  beforeEach(async () => {
    const routerMock = {
      navigateByUrl: jest.fn(),
      events: new BehaviorSubject({}),
    };

    await TestBed.configureTestingModule({
      imports: [
        StoreModule.forRoot({
          cards: cardsReducer,
        }),
      ],
      declarations: [ToolbarComponent],
      providers: [
        provideHttpClient(),
        provideHttpClientTesting(),
        { provide: Router, useValue: routerMock },
      ],
    }).compileComponents();

    fixture = TestBed.createComponent(ToolbarComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();

    router = TestBed.inject(Router);
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should initialize search input as disabled', () => {
    component.ngOnInit();
    expect(component.seachInput.disabled).toBe(true);
  });

  it('should navigate to home page when clicking on the logo', () => {
    const logo = fixture.debugElement.query(By.css('.logo'));
    logo.triggerEventHandler('click', null);

    expect(router.navigateByUrl).toHaveBeenCalledWith('/');
  });

  it('should logout when clicking on the logout button', () => {
    jest.spyOn(component, 'isLoggedIn$').mockReturnValue(of(true));
    fixture.detectChanges();

    const logoutButton = fixture.debugElement.query(By.css('.auth-button'));
    expect(logoutButton).not.toBeNull();
    jest.spyOn(component, 'logout');
    logoutButton.triggerEventHandler('click', null);

    expect(component.logout).toHaveBeenCalled();
  });
});
