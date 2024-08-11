import { NO_ERRORS_SCHEMA } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { StoreModule } from '@ngrx/store';

import { CreationCardFormComponent } from './creation-card-form.component';

describe('CreationCardFormComponent', () => {
  let component: CreationCardFormComponent;
  let fixture: ComponentFixture<CreationCardFormComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [StoreModule.forRoot({})],
      declarations: [CreationCardFormComponent],
      schemas: [NO_ERRORS_SCHEMA],
    }).compileComponents();

    fixture = TestBed.createComponent(CreationCardFormComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should create the form with default values', () => {
    expect(component.cardCreationForm).toBeTruthy();
    expect(component.cardCreationForm.get('title')?.value).toBe('');
    expect(component.tags.controls.length).toBe(1);
  });

  it('should validate required fields', () => {
    component.cardCreationForm.get('title')?.setValue('');
    expect(component.cardCreationForm.get('title')?.invalid).toBeTruthy();

    component.cardCreationForm.get('imageCover')?.setValue('');
    expect(component.cardCreationForm.get('imageCover')?.invalid).toBeTruthy();
  });

  it('should add a new tag', () => {
    const tagsCount = component.tags.length;
    component.addTag();
    expect(component.tags.length).toBe(tagsCount + 1);
  });

  it('should remove a tag', () => {
    component.addTag();
    const tagsCount = component.tags.length;
    component.removeTag(0);
    expect(component.tags.length).toBe(tagsCount - 1);
  });

  it('should display the tags title', () => {
    const tagsTitle = fixture.nativeElement.querySelector('h5.tags__title');
    expect(tagsTitle.textContent).toContain('Tags');
  });
});
