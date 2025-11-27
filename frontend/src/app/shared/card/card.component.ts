import { Component, CUSTOM_ELEMENTS_SCHEMA, Input } from '@angular/core';
import { Products } from '../../core/models/products.model';
import { Store } from '@ngrx/store';
import { productState } from '../../store/wishlist/wishlist.reducer';
import { addToWishListAction } from '../../store/wishlist/wishlist.action';
import { CartSignalService } from '../../core/services/cart-signal.service';
import { addToCartAction } from '../../store/addtocart/addtocart.action';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-card',
  imports: [CommonModule],
  templateUrl: './card.component.html',
  styleUrl: './card.component.css',
  schemas: [CUSTOM_ELEMENTS_SCHEMA]
  
})
export class CardComponent {
@Input() item! :Products
@Input() context: 'flash-sales' | 'best-selling' | 'explore-products' | 'wish-list'='flash-sales';
@Input() bestSelling:any;
  
getStars(rating: number): number[] {
  return Array(Math.floor(rating)).fill(0);
}

constructor(private CartSignalService:CartSignalService, 
private store: Store<{ cartPrdoduct: productState }>){}

wishListProduct(id:number){
  this.CartSignalService.addtoWishlistItem(id)
  this.store.dispatch(addToWishListAction({products:this.item}))  
}

addToCart(id:number){  
  this.CartSignalService.addToCartItem(id);
  this.store.dispatch(addToCartAction({product:this.item}))
}

}
