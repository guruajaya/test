import { Component, computed, OnInit, Signal, signal, WritableSignal } from '@angular/core';
import { ProductState } from '../../store/product/product.reducer';
import { Store } from '@ngrx/store';
import *as selectCartProduct from '../../store/addtocart/addtocart.selector';
import { Products } from '../../core/models/products.model';
import { deleteToCartAction } from '../../store/addtocart/addtocart.action';
import { CartSignalService } from '../../core/services/cart-signal.service';

@Component({
  selector: 'app-add-to-cart',
  imports: [],
  templateUrl: './add-to-cart.component.html',
  styleUrl: './add-to-cart.component.css'
})
export class AddToCartComponent implements OnInit {
  addToCartSelectItem: Products[] = [];
  quantities = signal<{ [id: number]: number }>({});

  constructor(private CartSignalService: CartSignalService, private store: Store<{ addtoCartProducts: ProductState }>) { }

  ngOnInit(): void {
    this.store.select(selectCartProduct.selectadtoCartProduct).subscribe((data:any) => {
      this.addToCartSelectItem = data;
    })
  }
  deleteCartItem(deleteId: number) {
    this.store.dispatch(deleteToCartAction({ product: deleteId }))
    this.CartSignalService.addToCartRemoveItem(deleteId);    
  }
  onSelectChange(event: Event, itemId: number) {
    const quantity = Number((event.target as HTMLSelectElement).value);
    this.quantities.update(q => ({ ...q, [itemId]: quantity }));
  }
  getTotal(item: any): number {
    const quantity = this.quantities()[item.id] || 1;
    return item.price * quantity;
  }

}
