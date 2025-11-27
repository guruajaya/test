import { NgModule } from '@angular/core';

import { AuthRoutingModule } from './auth-routing.module';
import { LayoutComponent } from './layout/layout.component';
import { DashboardComponent } from './dashboard/dashboard.component';


@NgModule({
  declarations: [],
  imports: [    
    AuthRoutingModule,
    LayoutComponent,
    DashboardComponent
  ]
})
export class AuthModule { }
