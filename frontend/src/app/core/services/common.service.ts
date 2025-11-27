import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { BehaviorSubject, Observable } from 'rxjs';
import { Products } from '../models/products.model';

@Injectable({
  providedIn: 'root'
})
export class CommonService {  
  // private iconBehaviourSubject = new BehaviorSubject<boolean>(true);
  // icon$ = this.iconBehaviourSubject.asObservable();

  private userSubject = new BehaviorSubject<any>(null);
  user$ = this.userSubject.asObservable();


  constructor(private http: HttpClient) {    
    const localUser = localStorage.getItem('loggedUser');
    if (localUser) {         
      this.userSubject.next(JSON.parse(localUser));      
    }
  }

  //  hideIcons() {
  //   this.iconBehaviourSubject.next(false);
  // }

  // showIcons() {
  //   this.iconBehaviourSubject.next(true);
  // }

  setUser(user: any) {
    this.userSubject.next(user);
  }

  clearUser() {
    this.userSubject.next(null);
  }

  getProducts(): Observable<Products[]> { 
    return this.http.get<Products[]>("http://localhost:3000/api/products");
  }

}
