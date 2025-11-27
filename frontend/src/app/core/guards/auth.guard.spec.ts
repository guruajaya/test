import { TestBed } from '@angular/core/testing';
import { Router } from '@angular/router';
import { routerGuard } from './auth.guard';

describe('routerGuard', () => {
  let mockRouter: jasmine.SpyObj<Router>;

  beforeEach(() => {
    mockRouter = jasmine.createSpyObj('Router', ['navigate']);
    TestBed.configureTestingModule({
      providers: [
        { provide: Router, useValue: mockRouter }
      ]
    });

    localStorage.clear();
  });

  it('should redirect authenticated user from auth route to /auth/layout', () => {
    localStorage.setItem('loggedUser', JSON.stringify({ name: 'Ajaya' }));

    const guardFn = routerGuard('auth');
    const result = guardFn({} as any, {} as any);

    expect(mockRouter.navigate).toHaveBeenCalledWith(['/auth/layout']);
    expect(result).toBeFalse();
  });

  it('should redirect unauthenticated user from unauth route to /auth/signup', () => {
    const guardFn = routerGuard('unauth');
    const result = guardFn({} as any, {} as any);

    expect(mockRouter.navigate).toHaveBeenCalledWith(['/auth/signup']);
    expect(result).toBeFalse();
  });

  it('should allow access for authenticated user on unauth route', () => {
    localStorage.setItem('loggedUser', JSON.stringify({ name: 'Ajaya' }));

    const guardFn = routerGuard('unauth');
    const result = guardFn({} as any, {} as any);
    expect(result).toBeTrue();
  });

  it('should allow access for unauthenticated user on auth route', () => {
    const guardFn = routerGuard('auth');
    const result = guardFn({} as any, {} as any);
    expect(result).toBeTrue();
  });
});
