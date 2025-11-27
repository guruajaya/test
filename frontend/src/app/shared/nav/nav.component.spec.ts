import { ComponentFixture, TestBed } from '@angular/core/testing';
import { NavComponent } from './nav.component';
import { Router, NavigationEnd } from '@angular/router';
import { CommonService } from '../../core/services/common.service';
import { SearchService } from '../../core/services/search.service';
import { CartSignalService } from '../../core/services/cart-signal.service';
import { of, Subject } from 'rxjs';
import { CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';

describe('NavComponent', () => {
  let component: NavComponent;
  let fixture: ComponentFixture<NavComponent>;
  let routerEvents$: Subject<any>;
  let mockRouter: any;
  let mockSearchService: any;
  let mockCommonService: any;
  let mockCartSignalService: any;

  beforeEach(async () => {
    routerEvents$ = new Subject();

    mockRouter = {
      events: routerEvents$.asObservable(),
      navigateByUrl: jasmine.createSpy('navigateByUrl')
    };

    mockSearchService = {
      emitSearch: jasmine.createSpy('emitSearch')
    };

    mockCommonService = {
      user$: of({ name: 'Test User' })
    };

    mockCartSignalService = {
      getCartItemCount: () => ['item1', 'item2'],
      getwishlistCount: () => ['wish1']
    };

    await TestBed.configureTestingModule({
      declarations: [],
      providers: [
        { provide: Router, useValue: mockRouter },
        { provide: SearchService, useValue: mockSearchService },
        { provide: CommonService, useValue: mockCommonService },
        { provide: CartSignalService, useValue: mockCartSignalService }
      ],
      schemas: [CUSTOM_ELEMENTS_SCHEMA]
    }).compileComponents();

    fixture = TestBed.createComponent(NavComponent);
    component = fixture.componentInstance;

    // Mock ViewChild manually
    component.search = {
      nativeElement: document.createElement('input')
    } as any;

    fixture.detectChanges();
  });

  it('should create the component', () => {
    expect(component).toBeTruthy();
  });

  it('should toggle menu visibility', () => {
    expect(component.isVisible).toBeFalse();
    component.toggleMenu();
    expect(component.isVisible).toBeTrue();
  });

  it('should toggle user dropdown', () => {
    expect(component.userdropdown).toBeFalse();
    component.toggleuserMenu();
    expect(component.userdropdown).toBeTrue();
  });

  it('should subscribe to user$ and set loggedUser', () => {
    expect(component.loggedUser).toEqual({ name: 'Test User' });
  });

  it('should emit search value on input event', (done) => {
    const input = component.search!.nativeElement;
    input.value = 'phone';

    const event = new Event('input');
    input.dispatchEvent(event);

    setTimeout(() => {
      expect(mockSearchService.emitSearch).toHaveBeenCalledWith('phone');
      done();
    }, 1100); // debounceTime is 1000ms
  });

  it('should hide icons on /auth/signup route', () => {
    routerEvents$.next(new NavigationEnd(1, '/auth/signup', '/auth/signup'));
    expect(component.showIcons).toBeFalse();
  });

  it('should show icons on other routes', () => {
    routerEvents$.next(new NavigationEnd(1, '/home', '/home'));
    expect(component.showIcons).toBeTrue();
  });

  it('should logout and navigate to signup', () => {
    localStorage.setItem('loggedUser', JSON.stringify({ name: 'Test' }));
    spyOn(window, 'alert');

    component.logout();

    expect(localStorage.getItem('loggedUser')).toBeNull();
    expect(component.loggedUser).toBeFalse();
    expect(component.userdropdown).toBeFalse();
    expect(window.alert).toHaveBeenCalledWith('logout sucessfully');
    expect(mockRouter.navigateByUrl).toHaveBeenCalledWith('/auth/signup');
  });

  it('should navigate to wishlist', () => {
    component.goToCompoent('wishlist');
    expect(mockRouter.navigateByUrl).toHaveBeenCalledWith('/auth/wishlist');
  });

  it('should navigate to addtoCart', () => {
    component.goToCompoent('addtoCart');
    expect(mockRouter.navigateByUrl).toHaveBeenCalledWith('/addtoCart');
  });

  it('should not navigate for unknown type', () => {
    component.goToCompoent('unknown');
    expect(mockRouter.navigateByUrl).not.toHaveBeenCalledWith('unknown');
  });

  it('should compute cartCount and wishListCount correctly', () => {
    expect(component.cartCount()).toBe(2);
    expect(component.wishListCount()).toBe(1);
  });
});