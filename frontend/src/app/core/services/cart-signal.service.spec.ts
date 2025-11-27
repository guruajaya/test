import { TestBed } from '@angular/core/testing';
import { CartSignalService } from './cart-signal.service';

describe('CartSignalService', () => {
  let service: CartSignalService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(CartSignalService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('should add item to cart if not already present', () => {
    service.addToCartItem(1);
    expect(service.getCartItemCount()).toContain(1);
  });

  it('should not add duplicate items to cart', () => {
    service.addToCartItem(2);
    service.addToCartItem(2);
    expect(service.getCartItemCount().length).toBe(1);
  });

  it('should remove item from cart', () => {
    service.addToCartItem(3);
    service.addToCartRemoveItem(3);
    expect(service.getCartItemCount()).not.toContain(3);
  });

  it('should add item to wishlist if not already present', () => {
    service.addtoWishlistItem(10);
    expect(service.getwishlistCount()).toContain(10);
  });

  it('should not add duplicate items to wishlist', () => {
    service.addtoWishlistItem(20);
    service.addtoWishlistItem(20);
    expect(service.getwishlistCount().length).toBe(1);
  });

  it('should remove item from wishlist', () => {
    service.addtoWishlistItem(30);
    service.removeWishlistItem(30);
    expect(service.getwishlistCount()).not.toContain(30);
  });

  it('should return empty cart and wishlist initially', () => {
    expect(service.getCartItemCount().length).toBe(0);
    expect(service.getwishlistCount().length).toBe(0);
  });
});
``