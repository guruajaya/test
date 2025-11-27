import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private loggedUserSubject = new BehaviorSubject<any | null>(this.getUserFromStorage());  
  public loggedUser$: Observable<any | null> = this.loggedUserSubject.asObservable();

  constructor() { }

  private getUserFromStorage(): any | null {
    const localUser = localStorage.getItem('loggedUser');
    return localUser ? JSON.parse(localUser) : null;
  }
  
  login(user: any) {
    localStorage.setItem('loggedUser', JSON.stringify(user));    
    this.loggedUserSubject.next(user);
  }
  
  logout() {
    localStorage.removeItem('loggedUser');   
    this.loggedUserSubject.next(null);
  }
}