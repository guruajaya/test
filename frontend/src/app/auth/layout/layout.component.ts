import { Component, OnInit } from '@angular/core';
import { HomeComponent } from '../../pages/components/home/home.component';
import { routerGuard } from '../../core/guards/auth.guard';
import { RouterModule } from '@angular/router';
import { FooterComponent } from '../../shared/footer/footer.component';
import { NavComponent } from '../../shared/nav/nav.component';

@Component({
  selector: 'app-layout',
  standalone: true,
  imports: [HomeComponent,FooterComponent, RouterModule, NavComponent],
  templateUrl: './layout.component.html',
  styleUrl: './layout.component.css'
})
export class LayoutComponent {
  

}
