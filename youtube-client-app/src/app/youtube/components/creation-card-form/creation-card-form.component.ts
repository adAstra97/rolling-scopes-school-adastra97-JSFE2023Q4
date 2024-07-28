import { Component, OnInit, ViewChild } from '@angular/core';
import {
  FormArray,
  FormBuilder,
  FormControl,
  FormGroup,
  FormGroupDirective,
  Validators,
} from '@angular/forms';

import { DateValidator } from '../../helpers/date.validator';

interface ICreationCardForm {
  title: FormControl<string | null>;
  description: FormControl<string | null>;
  imageCover: FormControl<string | null>;
  video: FormControl<string | null>;
  creationDate: FormControl<string | null>;
  tags: FormArray<
    FormGroup<{
      tag: FormControl<string | null>;
    }>
  >;
}

@Component({
  selector: 'app-creation-card-form',
  standalone: false,
  templateUrl: './creation-card-form.component.html',
  styleUrl: './creation-card-form.component.scss',
})
export class CreationCardFormComponent implements OnInit {
  @ViewChild(FormGroupDirective) formGroupDirective!: FormGroupDirective;

  public cardCreationForm!: FormGroup<ICreationCardForm>;

  constructor(private formBuilder: FormBuilder) {}

  public ngOnInit(): void {
    this.cardCreationForm = this.formBuilder.group<ICreationCardForm>({
      title: this.formBuilder.control('', [
        Validators.required,
        Validators.minLength(3),
        Validators.maxLength(20),
      ]),
      description: this.formBuilder.control('', Validators.maxLength(255)),
      imageCover: this.formBuilder.control('', Validators.required),
      video: this.formBuilder.control('', Validators.required),
      creationDate: this.formBuilder.control('', [
        Validators.required,
        DateValidator,
      ]),
      tags: this.formBuilder.array([this.createTag()]),
    });
  }

  get tags(): FormArray<FormGroup<{ tag: FormControl<string | null> }>> {
    return this.cardCreationForm.get('tags') as FormArray;
  }

  public onResetForm(): void {
    this.formGroupDirective.resetForm();
    this.tags.clear();
    this.tags.push(this.createTag());
  }

  public onCreationSubmit(): void {
    if (this.cardCreationForm.valid) {
      console.log('Card is successfully created');
    }
  }

  public createTag(): FormGroup<{
    tag: FormControl<string | null>;
  }> {
    return this.formBuilder.group({
      tag: this.formBuilder.control<string | null>('', Validators.required),
    });
  }

  public addTag(): void {
    if (this.tags.length < 5) {
      this.tags.push(this.createTag());
    }
  }

  public removeTag(index: number): void {
    if (this.tags.length > 1) {
      this.tags.removeAt(index);
    }
  }
}
