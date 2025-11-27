import { Component, computed, ElementRef, EventEmitter, OnInit, Output, ViewChild } from '@angular/core';
import { debounceTime, fromEvent, map } from 'rxjs';
import { CommonService } from '../../core/services/common.service';
import { Store } from '@ngrx/store';
import { Products } from '../../core/models/products.model';
import { NavigationEnd, Router, RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { SearchService } from '../../core/services/search.service';
import { CartSignalService } from '../../core/services/cart-signal.service';
import { CommonModule } from '@angular/common';
import { CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';

@Component({
  selector: 'app-nav',
  standalone: true,
  imports: [CommonModule, RouterOutlet, RouterLink, RouterLinkActive],
  templateUrl: './nav.component.html',
  styleUrl: './nav.component.css',
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
})
export class NavComponent implements OnInit {
  @Output() searchList = new EventEmitter<string>();
  @ViewChild('search', { static: true }) search?: ElementRef<HTMLInputElement>;
  cartCount = computed(() => this.CartSignalService.getCartItemCount().length);
  wishListCount = computed(() => this.CartSignalService.getwishlistCount().length);

  isVisible: boolean = false;
  showIcons: boolean = true;
  userdropdown: boolean = false;
  loggedUser: any;
  constructor(
    private routs: Router,
    private CartSignalService: CartSignalService,
    private commonService: CommonService,
    private searchService: SearchService,
    private store: Store<{ products: Products[] }>) {
  }

  toggleMenu() {
    this.isVisible = !this.isVisible;
  }

  toggleuserMenu() {
    this.userdropdown = !this.userdropdown
  }

  ngOnInit(): void {
    const searchObs = fromEvent(this.search!.nativeElement, 'input')
      .pipe(
        debounceTime(1000),
        map((e: Event) => (e.target as HTMLInputElement).value)
      )
    searchObs.subscribe((data: string) => {
      this.searchService.emitSearch(data)
    })
    this.commonService.user$.subscribe(user => {
      this.loggedUser = user;
    });
    // console.log(this.cartCount, 'cartCount')

    this.routs.events.subscribe(event => {
      if (event instanceof NavigationEnd) {
        if (event.url === '/auth/signup') {
          this.showIcons = false;
        } else {
          this.showIcons = true
        }
      }
    });
  }

  logout() {
    localStorage.removeItem('loggedUser');
    this.loggedUser = false;
    alert('logout sucessfully')
    this.routs.navigateByUrl('/auth/signup');
    this.userdropdown = false;
  }
  goToCompoent(type: String) {
    if (type === 'wishlist') {
      this.routs.navigateByUrl('/auth/wishlist')
    }
    else if (type == 'addtoCart') {
      this.routs.navigateByUrl('/addtoCart')
    }
  }

}
