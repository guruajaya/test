import { ComponentFixture, TestBed } from '@angular/core/testing';
import { WishListComponent } from './wish.component';
import { provideMockStore, MockStore } from '@ngrx/store/testing';
import { CartSignalService } from '../../core/services/cart-signal.service';
import { Products } from '../../core/models/products.model';
import { removeWishlistAction } from '../../store/wishlist/wishlist.action';
import { addToCartAction } from '../../store/addtocart/addtocart.action';
import { CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { MemoizedSelector } from '@ngrx/store';
import * as cartSelector from '../../store/wishlist/wishlist.selecter';

describe('WishListComponent', () => {
  let component: WishListComponent;
  let fixture: ComponentFixture<WishListComponent>;
  let store: MockStore;
  let cartSignalServiceSpy: jasmine.SpyObj<CartSignalService>;
  let mockSelector: MemoizedSelector<any, Products[]>;

  const mockProducts: Products[] = [
    { id: 1,
    title: 'Test Product',
    price:100,
    description:'test description',
    category:"test category",
    image:"image.jpg",
    rating: {
      rate: 4.5,
      count: 10
    },   
  },
  { id: 2,
    title: 'Test Product',
    price:100,
    description:'test description',
    category:"test category",
    image:"image.jpg",
    rating: {
      rate: 4.5,
      count: 10
    },
   
  }
]
   

  beforeEach(async () => {
    const spy = jasmine.createSpyObj('CartSignalService', ['removeWishlistItem', 'addToCartItem']);

    await TestBed.configureTestingModule({      
      providers: [
        provideMockStore(),
        { provide: CartSignalService, useValue: spy }
      ],
      schemas: [CUSTOM_ELEMENTS_SCHEMA]
    }).compileComponents();

    store = TestBed.inject(MockStore);
    cartSignalServiceSpy = TestBed.inject(CartSignalService) as jasmine.SpyObj<CartSignalService>;

    mockSelector = store.overrideSelector(cartSelector.selectCartProduct, mockProducts);

    fixture = TestBed.createComponent(WishListComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create the component', () => {
    expect(component).toBeTruthy();
  });

  it('should initialize wishlist items from store', () => {
    expect(component.wishListitems.length).toBe(2);
  });

  it('should dispatch removeWishlistAction and call CartSignalService', () => {
    component.removeItem(1);
    expect(store.dispatch).toHaveBeenCalledWith(removeWishlistAction({ id: 1 }));
    expect(cartSignalServiceSpy.removeWishlistItem).toHaveBeenCalledWith(1);
  });

  it('should dispatch addToCartAction and call CartSignalService', () => {
    const product = mockProducts[0];
    component.addtocart(product);
    expect(store.dispatch).toHaveBeenCalledWith(addToCartAction({ product }));
    expect(cartSignalServiceSpy.addToCartItem).toHaveBeenCalledWith(product.id);
  });
});