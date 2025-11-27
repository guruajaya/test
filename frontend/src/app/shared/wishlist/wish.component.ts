import { Component, Input, OnInit } from '@angular/core';
import { Store } from '@ngrx/store';
import { Products } from '../../core/models/products.model';
import * as cartSelector from '../../store/wishlist/wishlist.selecter';
import { CardComponent } from '../card/card.component';
import { removeWishlistAction } from '../../store/wishlist/wishlist.action';
import { AppState } from '../../store/App.state';
import { addToCartAction } from '../../store/addtocart/addtocart.action';
import { CartSignalService } from '../../core/services/cart-signal.service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-card',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './wish.component.html',
  styleUrl: './wish.component.css'
})
export class WishListComponent implements OnInit {
  wishListitems: Products[] = [];
  products: Products[] = [];

  constructor(private store: Store<AppState>, private CartSignalService: CartSignalService) { }

  ngOnInit(): void {
    this.store.select(cartSelector.selectCartProduct).subscribe(data => {
      this.wishListitems = data;
    })
  }
  removeItem(i: number) {
    this.store.dispatch(removeWishlistAction({ id: i }));
    this.CartSignalService.removeWishlistItem(i);
  }

  addtocart(item: Products) {
    this.store.dispatch(addToCartAction({ product: item }))
    this.CartSignalService.addToCartItem(item.id);
  }
}
