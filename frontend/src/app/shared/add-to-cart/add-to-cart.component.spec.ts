import { ComponentFixture, TestBed } from '@angular/core/testing';
import { AddToCartComponent } from './add-to-cart.component';
import { provideMockStore, MockStore } from '@ngrx/store/testing';
import { CartSignalService } from '../../core/services/cart-signal.service';
import { Products } from '../../core/models/products.model';
import { deleteToCartAction } from '../../store/addtocart/addtocart.action';
import { of } from 'rxjs';

describe('AddToCartComponent', () => {
  let component: AddToCartComponent;
  let fixture: ComponentFixture<AddToCartComponent>;
  let store: MockStore;
  let cartSignalService: jasmine.SpyObj<CartSignalService>;

  const mockProducts: Products[] = [
    { id: 1, title: 'Phone', price: 100,description:'test description', category: 'Mobiles', image: 'image.jpg', rating: { rate: 4.5, count: 10 } },
    { id: 2, title: 'cloth', price: 100,description:'test description', category: 'cloth', image: 'image.jpg', rating: { rate: 4.5, count: 10 } },
  ];

  beforeEach(async () => {
    const cartSignalSpy = jasmine.createSpyObj('CartSignalService', ['removeWishlistItem']);

    await TestBed.configureTestingModule({      
      providers: [
        provideMockStore({
          selectors: [
            {
              selector: require('../../store/addtocart/addtocart.selector').selectadtoCartProduct,
              value: mockProducts
            }
          ]
        }),
        { provide: CartSignalService, useValue: cartSignalSpy }
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(AddToCartComponent);
    component = fixture.componentInstance;
    store = TestBed.inject(MockStore);
    cartSignalService = TestBed.inject(CartSignalService) as jasmine.SpyObj<CartSignalService>;

    fixture.detectChanges();
  });

  it('should create the component', () => {
    expect(component).toBeTruthy();
  });

  it('should subscribe to store and populate addToCartSelectItem', () => {
    expect(component.addToCartSelectItem.length).toBe(2);
    expect(component.addToCartSelectItem[0].title).toBe('Phone');
  });

  it('should update quantity on select change', () => {
    const mockEvent = { target: { value: '3' } } as unknown as Event;
    component.onSelectChange(mockEvent, 1);
    expect(component.quantities()[1]).toBe(3);
  });

  it('should calculate total correctly', () => {
    component.quantities.set({ 1: 2 });
    const total = component.getTotal({ id: 1, price: 100 });
    expect(total).toBe(200);
  });

  it('should dispatch delete action and call removeWishlistItem', () => {
    spyOn(store, 'dispatch');
    component.deleteCartItem(1);
    expect(store.dispatch).toHaveBeenCalledWith(deleteToCartAction({ product: 1 }));
    expect(cartSignalService.removeWishlistItem).toHaveBeenCalledWith(1);
  });
});