import { createFeatureSelector, createSelector } from "@ngrx/store";
import { productState } from "./wishlist.reducer";

export const selectCartFeature = createFeatureSelector<productState>('wishListProducts');
export const selectCartProduct = createSelector(
  selectCartFeature,
  (state: productState) => state.addwishlistProducts
);
