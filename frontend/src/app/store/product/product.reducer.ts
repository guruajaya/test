import { createReducer, State } from "@ngrx/store";
import { Products } from "../../core/models/products.model";
import *as ProductActions from './product.action';
import { on } from "@ngrx/store";

export interface ProductState{
  Products:Products[];
  // error:string | null;  
}

export const initialState: ProductState={
  Products:[],
 
}

export const productReducer = createReducer(
  initialState,

  on(ProductActions.loadProductsSuccess, ((state, { Products }) => ({
    ...state,
    Products:Products,
    error:null
  }))),

  on(ProductActions.loadFailure, ((state, { error }) => ({
    ...state,
    error: error
  })))  
  
)