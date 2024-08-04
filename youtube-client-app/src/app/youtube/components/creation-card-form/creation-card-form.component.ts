import { Component, OnInit, ViewChild } from '@angular/core';
import {
  FormArray,
  FormBuilder,
  FormControl,
  FormGroup,
  FormGroupDirective,
  Validators,
} from '@angular/forms';
import { Store } from '@ngrx/store';

import { FilterService } from '../../../core/services/filter/filter.service';
import { SnackBarService } from '../../../core/services/snack-bar/snack-bar.service';
import * as CustomCardsActions from '../../../redux/actions/custom-cards.actions';
import { ICardItem } from '../../../shared/models/card-item.model';
import { DateValidator } from '../../helpers/date.validator';

interface ICreationCardForm {
  title: FormControl<string | null>;
  description: FormControl<string | null>;
  imageCover: FormControl<string | null>;
  video: FormControl<string | null>;
  creationDate: FormControl<Date | null>;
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

  constructor(
    private formBuilder: FormBuilder,
    private store: Store,
    private snackBarService: SnackBarService,
    private filterService: FilterService
  ) {}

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
      creationDate: this.formBuilder.control(new Date(), [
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
      const newCustomCard: ICardItem = {
        kind: 'custom#card',
        id: `custom${Date.now()}`,
        snippet: {
          publishedAt: String(this.cardCreationForm.value.creationDate),
          thumbnails: {
            high: {
              url: this.cardCreationForm.value.imageCover!,
            },
            medium: {
              url: this.cardCreationForm.value.imageCover!,
            },
          },
          title: this.cardCreationForm.value.title!,
          description: this.cardCreationForm.value.description || '',
          videoUrl: this.cardCreationForm.value.video!,
          tags: this.tags.controls.map(tagGroup => tagGroup.get('tag')!.value!),
        },
        statistics: {
          viewCount: '',
          likeCount: '',
          favoriteCount: '',
          commentCount: '',
        },
      };

      this.store.dispatch(
        CustomCardsActions.createCustomCard({ customCard: newCustomCard })
      );
      this.snackBarService.openSnackBar();
      this.onResetForm();
      this.filterService.resetFilters();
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
