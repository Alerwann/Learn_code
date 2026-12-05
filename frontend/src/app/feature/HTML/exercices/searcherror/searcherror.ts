import { Component, inject } from '@angular/core';
import { SearchErrorService } from '../../../../services/search-error-service';
import { toSignal } from '@angular/core/rxjs-interop';

@Component({
  imports: [],
  selector: 'app-search-error',
  styleUrl: './searcherror.css',
  templateUrl: './searcherror.html',
})
export class SearchError {
  private readonly searchErrorService = inject(SearchErrorService);
  items = toSignal(this.searchErrorService.getBySubject(1), { initialValue: [] });
}
