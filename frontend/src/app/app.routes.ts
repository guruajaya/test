import { Routes } from '@angular/router';
import {routerGuard } from './core/guards/auth.guard';
import { HomeComponent } from './pages/components/home/home.component';
import { NavComponent } from './shared/nav/nav.component';
import { WishListComponent } from './shared/wishlist/wish.component';
import { LayoutComponent } from './auth/layout/layout.component';
import { DashboardComponent } from './auth/dashboard/dashboard.component';
import { SignupComponent } from './auth/signup/signup.component';

export const routes: Routes = [
    {path:'', redirectTo:'home', pathMatch:'full'},    
    {path:'', loadComponent:()=>import('./pages/components/home/home.component').then(m=>m.HomeComponent)},
    {path:'auth', loadChildren:()=>import('./auth/auth.module').then(m=>m.AuthModule)},
    {path:'wishlist', loadComponent:()=>import('./shared/wishlist/wish.component').then(m=>m.WishListComponent)},
    {path:'addtoCart', loadComponent:()=>import('./shared/add-to-cart/add-to-cart.component').then(m=>m.AddToCartComponent)}
  
    // {path:'', component:LayoutComponent,
    //     children:[
    //         {path:'', component:DashboardComponent},
    //         {path:'signup', component:SignupComponent},
        
    //     ]            
    // }
];
