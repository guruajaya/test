import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';

export const routerGuard = (mode: 'auth' | 'unauth'): CanActivateFn => {
  return (route, state) => {
    const router = inject(Router);
    const isLoggedIn = !!localStorage.getItem('loggedUser');
    if (mode === 'auth' && isLoggedIn) {
      router.navigate(['/auth/layout']);
      return false;
    }

    if (mode === 'unauth' && !isLoggedIn) {
      router.navigate(['/auth/signup']);
      return false;
    }
    return true;
  };
};
