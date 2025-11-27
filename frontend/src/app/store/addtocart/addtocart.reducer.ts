import { createReducer, on } from "@ngrx/store";
import { Products } from "../../core/models/products.model";
import { addToCartAction, deleteToCartAction } from "./addtocart.action";


export interface ProductState {
    AddtoCartProducts: Products[];
    
}

export const initialState: ProductState = {
    AddtoCartProducts: [],
   
}

export const addToCartReducer = createReducer(
    initialState,

    on(addToCartAction, (state, { product }) => ({
        ...state,
        AddtoCartProducts: [...state.AddtoCartProducts, product]
    })),

    on(deleteToCartAction, (state, { product }) => ({
        ...state,
        AddtoCartProducts: state.AddtoCartProducts.filter((item, index) => index !== product)
    }))
)