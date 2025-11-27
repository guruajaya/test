import { createFeatureSelector, createSelector } from "@ngrx/store";
import { ProductState } from "../addtocart/addtocart.reducer";

export const selectCartFeature = createFeatureSelector<ProductState>('addtoCartProducts');
export const selectadtoCartProduct = createSelector(
  selectCartFeature,
  (state: ProductState) => state.AddtoCartProducts
);
