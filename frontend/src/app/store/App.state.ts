import { ProductState } from "./product/product.reducer";

export interface AppState {
  products: ProductState;
  wishListProducts: ProductState;
}
