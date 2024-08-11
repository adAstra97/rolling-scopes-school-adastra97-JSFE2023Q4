import { NO_ERRORS_SCHEMA } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { StoreModule } from '@ngrx/store';

import { FilteringComponent } from './filtering.component';

describe('FilteringComponent', () => {
  let component: FilteringComponent;
  let fixture: ComponentFixture<FilteringComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [StoreModule.forRoot({})],
      declarations: [FilteringComponent],
      schemas: [NO_ERRORS_SCHEMA],
    }).compileComponents();

    fixture = TestBed.createComponent(FilteringComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should initialize inputValue as an empty string', () => {
    expect(component.inputValue).toBe('');
  });

  it('should add visible class when isFilteringVisible is true', () => {
    component.isFilteringVisible = true;
    fixture.detectChanges();

    const filteringBlock =
      fixture.debugElement.nativeElement.querySelector('.filtering');
    expect(filteringBlock.classList).toContain('visible');
  });
});
