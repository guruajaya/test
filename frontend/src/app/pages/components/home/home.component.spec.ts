import { ComponentFixture, TestBed, fakeAsync, tick } from '@angular/core/testing';
import { HomeComponent } from './home.component';
import { provideMockStore, MockStore } from '@ngrx/store/testing';
import { SearchService } from '../../../core/services/search.service';
import { of, Subject } from 'rxjs';
import * as ProductActions from '../../../store/product/product.action';
import * as ProductSelector from '../../../store/product/product.selectors';
import { Products } from '../../../core/models/products.model';

describe('HomeComponent', () => {
  let component: HomeComponent;
  let fixture: ComponentFixture<HomeComponent>;
  let mockStore: MockStore;
  let searchService: jasmine.SpyObj<SearchService>;
  let searchSubject: Subject<string>;

  const mockProducts: Products[] = [
    { id: 1, title: 'Phone', price: 100, description: 'desc', category: 'Mobiles', image: 'img.jpg', rating: { rate: 4.5, count: 10 } },
    { id: 2, title: 'Laptop', price: 200, description: 'desc', category: 'Laptops', image: 'img2.jpg', rating: { rate: 4.2, count: 5 } }
  ];

  beforeEach(async () => {
    searchSubject = new Subject<string>();
    const searchSpy = jasmine.createSpyObj('SearchService', [], { searchItems$: searchSubject.asObservable() });

    await TestBed.configureTestingModule({
      imports: [],
      providers: [
        provideMockStore({
          selectors: [
            { selector: ProductSelector.selectAllProducts, value: mockProducts }
          ]
        }),
        { provide: SearchService, useValue: searchSpy }
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(HomeComponent);
    component = fixture.componentInstance;
    mockStore = TestBed.inject(MockStore);
    searchService = TestBed.inject(SearchService) as jasmine.SpyObj<SearchService>;

    fixture.detectChanges();
  });

 
  it('should create the HomeComponent', () => {
    expect(component).toBeTruthy();
  });

  
  it('should load products from the store on init', fakeAsync(() => {
    component.ngOnInit();
    tick();
    expect(component.items.length).toBe(2);
    expect(component.exploreProducts.length).toBe(2);
  }));

  
  it('should dispatch ProductActions.loadProducts on creation', () => {
    const dispatchSpy = spyOn(mockStore, 'dispatch');
    const newFixture = TestBed.createComponent(HomeComponent);
    newFixture.detectChanges();
    expect(dispatchSpy).toHaveBeenCalledWith(ProductActions.loadProducts());
  });

  
  it('should update time units', () => {
    component.updateTimeUnits();
    expect(component.timesUnit.length).toBe(4);
    expect(component.timesUnit[0].lable).toBe('Days');
    expect(component.timesUnit[1].lable).toBe('Hours');
  });

  
  it('should filter products correctly when searchList is provided', () => {
    component.items = mockProducts;
    component.searchList = 'Mobiles';
    component.searchItem();
    expect(component.exploreProducts.length).toBe(1);
    expect(component.exploreProducts[0].category).toBe('Mobiles');
  });

  
  it('should reset exploreProducts when searchList is empty', () => {
    component.items = mockProducts;
    component.searchList = '';
    component.searchItem();
    expect(component.exploreProducts).toEqual(mockProducts);
  });

 
  it('should update searchList when SearchService emits a value', fakeAsync(() => {
    component.ngOnInit();
    searchSubject.next('Laptops');
    tick();
    expect(component.searchList).toBe('Laptops');
    expect(component.exploreProducts.some(p => p.category === 'Laptops')).toBeTrue();
  }));

 
  it('should call getproductList() on ngOnInit', fakeAsync(() => {
    const spy = spyOn(component, 'getproductList').and.callThrough();
    component.ngOnInit();
    tick();
    expect(spy).toHaveBeenCalled();
  }));

  
  it('should update currentDate and time units periodically', fakeAsync(() => {
    const oldTime = component.currentDate.getSeconds();
    component.ngOnInit();
    tick(2000); 
    expect(component.currentDate.getSeconds()).not.toBe(oldTime);
  }));
});
