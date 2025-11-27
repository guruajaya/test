import { createReducer, on } from "@ngrx/store";
import *as addToWishListAction from './wishlist.action';
import { Products } from "../../core/models/products.model";


export interface productState{
    addwishlistProducts:Products[];
}
export const initialState:productState={
    addwishlistProducts:[]
}
export const addToWishListReducer=createReducer(
    initialState,

    on(addToWishListAction.addToWishListAction, (state, { products }) =>
        state.addwishlistProducts.some(p => p.id === products.id)
            ? state
            : {
                ...state,
                addwishlistProducts: [...state.addwishlistProducts, products]
            }
    ),
    on(addToWishListAction.removeWishlistAction, (state, { id }) => ({
        ...state,
        addwishlistProducts: state.addwishlistProducts.filter((item, index) => index !== id)
    }))
  

)