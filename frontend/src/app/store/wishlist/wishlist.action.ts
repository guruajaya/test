import { createAction, props } from "@ngrx/store";
import { Products } from "../../core/models/products.model";

export const addToWishListAction=createAction('[Cart component] add to wish list', props<{products:Products}>())
export const removeWishlistAction=createAction('[wishlist component] remove item', props<{id:number}>())
