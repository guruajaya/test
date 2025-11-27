import { createAction, props } from "@ngrx/store";
import { Products } from "../../core/models/products.model";

export const addToCartAction=createAction('[Card component] add to cart', props<{product:Products}>())
export const deleteToCartAction=createAction('[add to Card component] delete cart item', props<{product:number}>())