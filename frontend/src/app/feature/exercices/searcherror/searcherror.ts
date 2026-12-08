import { Component, computed, inject, input, signal } from '@angular/core';
import { SearchErrorService } from '../../../services/search-error-service';
import { toObservable, toSignal } from '@angular/core/rxjs-interop';
import { NgForm, FormsModule } from '@angular/forms';
import { switchMap } from 'rxjs';

@Component({
  imports: [FormsModule],
  selector: 'app-search-error',
  styleUrl: './searcherror.css',
  templateUrl: './searcherror.html',
})
export class SearchError {
  readonly nameSubject = input.required<string>();

  private readonly searchErrorService = inject(SearchErrorService);

  items = toSignal(
    toObservable(this.nameSubject).pipe(
      switchMap((nameSubject) => this.searchErrorService.getBySubject(nameSubject)),
    ),
    { initialValue: [] },
  );
  index = signal(0);

  currentItem = computed(() => this.items()[this.index()] ?? null);
  canGoPrev = computed(() => this.index() > 0);
  canGoNext = computed(() => this.index() < this.items().length - 1);

  message = signal('');

  addIndex(actualInd: number) {
    console.log();
    if (actualInd < this.items().length - 1) {
      this.message.update(() => '');
      this.index.update((index) => index + 1);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }

  soustractIndex(actualInd: number) {
    if (actualInd > 0) {
      this.message.update(() => '');
      this.index.update((index) => index - 1);

      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }

  onSubmit(form: NgForm) {
    const student_response = form.value['student_response'];
    const currentItem = this.items()[this.index()];
    const good_answer = currentItem.search_error_response;
    let finalmessage = 'Pas de réponse enregistrée';
    if (form.valid) {
      student_response === good_answer
        ? (finalmessage = 'Bonne réponse')
        : (finalmessage = currentItem.search_error_explication);
    }
    this.message.update(() => finalmessage);
  }
}
