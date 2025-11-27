import { ApplicationConfig, isDevMode, provideZoneChangeDetection } from '@angular/core';
import { PreloadAllModules, provideRouter  } from '@angular/router';
import { provideState, provideStore } from '@ngrx/store';
import { provideEffects } from '@ngrx/effects';
import { provideStoreDevtools } from '@ngrx/store-devtools';
import { routes } from './app.routes';
import { provideHttpClient } from '@angular/common/http';
import { productReducer } from './store/product/product.reducer';
import { ProductEffects } from './store/product/product.effects';
import { addToWishListReducer } from './store/wishlist/wishlist.reducer';
import { addToCartReducer } from './store/addtocart/addtocart.reducer';

export const appConfig: ApplicationConfig = {
  providers: [provideZoneChangeDetection({ eventCoalescing: true }), 
  provideHttpClient(),
  provideRouter(routes),
  
  provideStore(),
  provideState({name:'products', reducer:productReducer}),
  provideState({ name: 'wishListProducts', reducer: addToWishListReducer }),
  provideState({name:'addtoCartProducts', reducer:addToCartReducer}),
  provideStore(),
  provideEffects([ProductEffects]),
  provideStoreDevtools({
    maxAge: 25,
    logOnly: !isDevMode(),
    autoPause: true,
    trace: false,
    traceLimit: 75,    
  })
 
]
};
