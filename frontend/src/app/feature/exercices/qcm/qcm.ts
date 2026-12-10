import { Component, computed, inject, input, signal } from '@angular/core';
import { toObservable, toSignal } from '@angular/core/rxjs-interop';
import { RouterLink } from '@angular/router';
import { switchMap } from 'rxjs';
import { QcmServices } from '../../../services/qcm-services';
import { NgForm, ReactiveFormsModule, NonNullableFormBuilder, Validators } from '@angular/forms';

@Component({
  imports: [ReactiveFormsModule],
  selector: 'app-qcm',
  styleUrl: './qcm.css',
  templateUrl: './qcm.html',
})
export class Qcm {
  private fb = inject(NonNullableFormBuilder);
  private readonly qcmService = inject(QcmServices);
  readonly nameSubject = input.required<string>();

  items = toSignal(
    toObservable(this.nameSubject).pipe(
      switchMap((nameSubject) => this.qcmService.getQcmBySubject(nameSubject)),
    ),
    { initialValue: [] },
  );

  index = signal(3);
  showSoluce = signal(false);

  currentItem = computed(() => this.items()[this.index()] ?? null);
  currentItemAnswer = computed(() => this.currentItem().qcm_answer ?? null);
  canGoPrev = computed(() => this.index() > 0);
  canGoNext = computed(() => this.index() < this.items().length - 1);

  message = signal('');

  addIndex(actualInd: number) {
    console.log();
    if (actualInd < this.items().length - 1) {
      this.message.update(() => '');
      this.index.update((index) => index + 1);
      window.scrollTo({ top: 0, behavior: 'smooth' });
      this.showSoluce.update(() => false);
    }
  }

  soustractIndex(actualInd: number) {
    if (actualInd > 0) {
      this.message.update(() => '');
      this.index.update((index) => index - 1);
      this.showSoluce.update(() => false);

      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }

  form = this.fb.group({
    selectedValue: ['', Validators.required],
  });
  resultat = signal<boolean | null>(null);

  onSubmit() {
    if (this.form.invalid) {
      return;
    }

    const { selectedValue } = this.form.getRawValue();
    let result;

    this.currentItemAnswer().forEach((element) => {
      if (element.answer === selectedValue) {
        result = element.is_correct;
        return;
      }
    });
    this.showSoluce.update(() => true);
    console.log(result);
  }
}
