import { Injectable } from '@angular/core';
import { Subject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class SearchService {
  private searchItems = new Subject<string>();
  searchItems$ = this.searchItems.asObservable();

  constructor() {}

  emitSearch(term: string) {
    this.searchItems.next(term);
  }

}
