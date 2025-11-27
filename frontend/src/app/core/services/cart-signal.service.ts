import { Injectable, signal } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class CartSignalService {

  private cartitemIds=signal<number[]>([]);
  getCartItemCount =this.cartitemIds.asReadonly();

  private wishlistids=signal<number[]>([]);
  getwishlistCount=this.wishlistids.asReadonly();  

  addToCartItem(productId:number){
      const current=this.cartitemIds();     
        this.cartitemIds.set([...current, productId]);
      
  }
  addtoWishlistItem(productId:number){
    const currentwishlistids=this.wishlistids();
    if(!currentwishlistids.includes(productId)){
      this.wishlistids.set([...currentwishlistids, productId]);
    }    
  }
  removeWishlistItem(productId: number) {
    const currentwishlistids = this.wishlistids();
    currentwishlistids.splice(productId, 1);
    this.wishlistids.set([...currentwishlistids]);
  }

  addToCartRemoveItem(productId: number) {
    const currentIds = this.cartitemIds();
    currentIds.splice(productId, 1);
    this.cartitemIds.set([...currentIds]);
  }
  
  clearWishlist() {
    this.wishlistids.set([]);
  }


  constructor() { }
}
