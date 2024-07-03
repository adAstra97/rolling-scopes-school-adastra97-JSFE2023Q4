import { ComponentFixture, TestBed } from '@angular/core/testing';

import { HeaderSortingButtonComponent } from './header-sorting-button.component';

describe('HeaderSortingButtonComponent', () => {
  let component: HeaderSortingButtonComponent;
  let fixture: ComponentFixture<HeaderSortingButtonComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [HeaderSortingButtonComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(HeaderSortingButtonComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
