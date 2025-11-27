import { TestBed } from '@angular/core/testing';
import { SearchService } from './search.service';

describe('SearchService', () => {
  let service: SearchService;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [SearchService]
    });
    service = TestBed.inject(SearchService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  describe('searchItems$', () => {
    it('should initially not emit any value', (done) => {
      let emitted = false;
      
      service.searchItems$.subscribe(() => {
        emitted = true;
      });

      setTimeout(() => {
        expect(emitted).toBeFalse();
        done();
      }, 0);
    });

    it('should emit the search term when emitSearch is called', (done) => {
      const testSearchTerm = 'test search';
      
      service.searchItems$.subscribe((term) => {
        expect(term).toBe(testSearchTerm);
        done();
      });

      service.emitSearch(testSearchTerm);
    });

    it('should emit multiple search terms in sequence', (done) => {
      const searchTerms = ['first', 'second', 'third'];
      const emittedTerms: string[] = [];

      service.searchItems$.subscribe({
        next: (term) => {
          emittedTerms.push(term);
          if (emittedTerms.length === searchTerms.length) {
            expect(emittedTerms).toEqual(searchTerms);
            done();
          }
        }
      });

      searchTerms.forEach(term => service.emitSearch(term));
    });

    it('should emit the search term to multiple subscribers', (done) => {
      const testSearchTerm = 'test';
      let subscriber1Received = false;
      let subscriber2Received = false;

      service.searchItems$.subscribe(term => {
        expect(term).toBe(testSearchTerm);
        subscriber1Received = true;
        if (subscriber1Received && subscriber2Received) done();
      });

      service.searchItems$.subscribe(term => {
        expect(term).toBe(testSearchTerm);
        subscriber2Received = true;
        if (subscriber1Received && subscriber2Received) done();
      });

      service.emitSearch(testSearchTerm);
    });

    it('should emit empty string when called with empty string', (done) => {
      service.searchItems$.subscribe(term => {
        expect(term).toBe('');
        done();
      });

      service.emitSearch('');
    });
  });
});
