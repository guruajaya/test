import { ComponentFixture, TestBed } from '@angular/core/testing';
import { CardComponent } from './card.component';
import { provideMockStore, MockStore } from '@ngrx/store/testing';
import { CartSignalService } from '../../core/services/cart-signal.service';
import { Products } from '../../core/models/products.model';
import { CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';

describe('CardComponent', () => {
  let component: CardComponent;
  let fixture: ComponentFixture<CardComponent>;
  let store: MockStore;
  let cartSignalServiceSpy: jasmine.SpyObj<CartSignalService>;

  const mockProduct: Products = {
    id: 1,
    title: 'Test Product',
    price:100,
    description:'test description',
    category:"test category",
    image:"image.jpg",
    rating: {
      rate: 4.5,
      count: 10
    },
   
  };

  beforeEach(async () => {
    const spy = jasmine.createSpyObj('CartSignalService', ['addtoWishlistItem', 'addToCartItem']);

    await TestBed.configureTestingModule({      
      providers: [
        provideMockStore(),
        { provide: CartSignalService, useValue: spy }
      ],
      schemas: [CUSTOM_ELEMENTS_SCHEMA]
    }).compileComponents();

    store = TestBed.inject(MockStore);
    cartSignalServiceSpy = TestBed.inject(CartSignalService) as jasmine.SpyObj<CartSignalService>;
    fixture = TestBed.createComponent(CardComponent);
    component = fixture.componentInstance;
    component.item = mockProduct;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should return correct number of stars', () => {
    const stars = component.getStars(4.5);
    expect(stars.length).toBe(4);
  });

  it('should dispatch addToWishListAction and call CartSignalService', () => {
    component.wishListProduct(mockProduct.id);
    expect(cartSignalServiceSpy.addtoWishlistItem).toHaveBeenCalledWith(mockProduct.id);    
  });

  it('should dispatch addToCartAction and call CartSignalService', () => {
    component.addToCart(mockProduct.id);
    expect(cartSignalServiceSpy.addToCartItem).toHaveBeenCalledWith(mockProduct.id);
  });
});
