import { createAction, props } from "@ngrx/store";
import { Products } from "../../core/models/products.model";

export const loadProducts=createAction('[product component] load products');
export const loadProductsSuccess=createAction('[product component] load products sucess',  props<{Products:Products[]}>());
export const loadFailure = createAction('[product component] load products failure', props<{ error: string }>());


