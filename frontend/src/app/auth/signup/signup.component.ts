import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { CommonService } from '../../core/services/common.service';

@Component({
  selector: 'app-signup',
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './signup.component.html',
  styleUrls: ['./signup.component.css'],

})
export class SignupComponent implements OnInit {
  resisterForm!: FormGroup;
  loginForm!: FormGroup;
  activeForm: 'login' | 'signup' = 'signup';

  constructor(
    private fb: FormBuilder,
    private router: Router,
    private commonservices: CommonService
  ) {
  }

  loginToggle(form: 'signup' | 'login') {
    this.activeForm = form;
  }

  ngOnInit(): void {
    this.resisterForm = this.fb.group({
      name: ['', Validators.required],
      email: ['', Validators.required],
      password: ['', Validators.required]
    });
    this.loginForm = this.fb.group({
      email: ['', Validators.required],
      password: ['', Validators.required]
    })

  }
  onSubmit() {
    const newUser = this.resisterForm.value;
    const localUsers = localStorage.getItem('users');
    let users: any = [];
    if (localUsers) {
      try {
        users = JSON.parse(localUsers);
      } catch (e) {
        console.error('Error parsing users from localStorage:', e);
        users = [];
      }
    }
    users.push(newUser);
    localStorage.setItem('users', JSON.stringify(users));
    setTimeout(() => {
      alert('User Registered Successfully')
    }, 1000)
  }
  userLogin() {
    const localUsers = localStorage.getItem('users');
    if (localUsers !== null) {
      const users = JSON.parse(localUsers);
      const isUserExist = users.find((user: any) =>
      user.email === this.loginForm.value.email &&
      user.password === this.loginForm.value.password
      );

      if (isUserExist !== undefined) {
        alert('User Login Successfully');
        localStorage.setItem('loggedUser', JSON.stringify(isUserExist));
        this.commonservices.setUser(isUserExist)
        this.router.navigate(['/layout']);
        // this.commonservices.hideIcons()
      } else {
        alert('Invalid credentials');
      }
    } else {
      alert('No registered users found');
    }
  }
}
