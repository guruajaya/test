import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { SignupComponent } from './signup/signup.component';
import { LayoutComponent } from './layout/layout.component';
import { routerGuard } from '../core/guards/auth.guard';
import { WishListComponent } from '../shared/wishlist/wish.component';

const routes: Routes = [
  { path: '', redirectTo: 'signup', pathMatch: 'full' },
  { path: 'signup', component: SignupComponent, canActivate:[routerGuard('auth')],},
  { path: 'layout', component: LayoutComponent, canActivate:[routerGuard('unauth')],},
  { path: 'wishlist', component: WishListComponent}
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class AuthRoutingModule { }
