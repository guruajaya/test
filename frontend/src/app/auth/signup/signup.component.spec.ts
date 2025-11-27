import { ComponentFixture, TestBed } from '@angular/core/testing';
import { SignupComponent } from './signup.component';
import { ReactiveFormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { CommonService } from '../../core/services/common.service';

describe('SignupComponent', () => {
  let component: SignupComponent;
  let fixture: ComponentFixture<SignupComponent>;
  let routerSpy = jasmine.createSpyObj('Router', ['navigate']);
  let commonServiceSpy = jasmine.createSpyObj('CommonService', ['setUser']);

  beforeEach(async () => {
    await TestBed.configureTestingModule({      
      imports: [ReactiveFormsModule],
      providers: [
        { provide: Router, useValue: routerSpy },
        { provide: CommonService, useValue: commonServiceSpy }
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(SignupComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create the component', () => {
    expect(component).toBeTruthy();
  });

  it('should initialize forms on ngOnInit', () => {
    component.ngOnInit();
    expect(component.resisterForm).toBeDefined();
    expect(component.loginForm).toBeDefined();
  });

  it('should toggle active form', () => {
    component.loginToggle('login');
    expect(component.activeForm).toBe('login');
    component.loginToggle('signup');
    expect(component.activeForm).toBe('signup');
  });

it('should register a user and store in localStorage', () => {
  component.resisterForm.setValue({
    name: 'Test User',
    email: 'test@example.com',
    password: '123456'
  });

  spyOn(window, 'alert');

  component.onSubmit();

  const users = JSON.parse(localStorage.getItem('users') || '[]');
  expect(users.length).toBeGreaterThan(0);
  expect(users.some((u: any) => u.email === 'test@example.com')).toBeTrue();
  expect(window.alert).toHaveBeenCalledWith('User Registered Successfully');
});


  it('should login a registered user', () => {
    const testUser = {
      name: 'Test User',
      email: 'test@example.com',
      password: '123456'
    };
    localStorage.setItem('users', JSON.stringify([testUser]));

    component.loginForm.setValue({
      email: 'test@example.com',
      password: '123456'
    });

    spyOn(window, 'alert');
    component.userLogin();

    expect(window.alert).toHaveBeenCalledWith('User Login Successfully');
    expect(localStorage.getItem('loggedUser')).toContain('test@example.com');
    expect(commonServiceSpy.setUser).toHaveBeenCalledWith(testUser);
    expect(routerSpy.navigate).toHaveBeenCalledWith(['/auth/layout']);
  });

  it('should show alert for invalid login credentials', () => {
    localStorage.setItem('users', JSON.stringify([]));

    component.loginForm.setValue({
      email: 'wrong@example.com',
      password: 'wrongpass'
    });

    spyOn(window, 'alert');
    component.userLogin();

    expect(window.alert).toHaveBeenCalledWith('Invalid credentials');
  });

  it('should show alert when no users are registered', () => {
    localStorage.removeItem('users');

    component.loginForm.setValue({
      email: 'test@gmail.com',
      password: '123456'
    });

    spyOn(window, 'alert');
    component.userLogin();

    expect(window.alert).toHaveBeenCalledWith('No registered users found');
  });
});