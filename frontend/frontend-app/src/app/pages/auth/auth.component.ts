import { Component } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';

@Component({
  selector: 'app-auth',
  templateUrl: './auth.component.html',
  styleUrls: ['./auth.component.css']
})
export class AuthComponent {
  signupData = {
    name: '',
    email: '',
    password: '',
    baby_name: '',
    baby_dob: '',
    birth_type: '',       // <-- Add this
  family_contact: ''
  };
  loginData = {
    email: '',
    password: ''
  };
  loginError = '';

  constructor(private http: HttpClient, private router: Router) {}

  onSignup() {

  const payload = {
    name: this.signupData.name,
    email: this.signupData.email,
    password: this.signupData.password,
    baby_name: this.signupData.baby_name,
    birth_date: this.signupData.baby_dob,               // 🔁 renamed
    birth_method: this.signupData.birth_type,           // 🔁 renamed
    family_contact_email: this.signupData.family_contact // 🔁 renamed
  };


   if (Object.values(payload).some(val => !val)) {
    alert('Please fill all the fields.');
    return;
  }
    this.http.post('http://localhost:5000/api/users/signup', payload).subscribe(
      (res: any) => {
        alert('Signup successful!');
        // Optionally store token/user data
        this.router.navigate(['/chat']); // Redirect to chatbot or home page
      },
      (err) => {
        alert('Signup failed. Please try again.');
        console.error(err);
      }
    );
  }
   onLogin() {
     if (!this.loginData.email || !this.loginData.password) {
    alert('Please fill in all fields');
    return;
  }
    this.http.post('http://localhost:5000/api/users/login', this.loginData)
      .subscribe({
        next: (res: any) => {
          // Store token or user info if needed
          alert('Login successful!');
          this.router.navigate(['/home']);
        // Redirect based on role or show dashboard etc.
        console.log(res);
          localStorage.setItem('user', JSON.stringify(res.user));
        },
        error: (err) => {
          console.error(err);
          this.loginError = err.error.message || 'Login failed';
        }
      });
   }

}
