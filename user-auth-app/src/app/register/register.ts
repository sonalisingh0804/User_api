import { Component } from '@angular/core';

import { FormsModule } from '@angular/forms';

import { Router } from '@angular/router';

import { AuthService } from '../services/auth';

@Component({

  selector: 'app-register',

  standalone: true,

  imports: [FormsModule],

  templateUrl: './register.html',

  styleUrls: ['./register.css']

})

export class RegisterComponent {

  user = {

    name:'',
    email:'',
    password:''

  };

  constructor(

    private auth:AuthService,
    private router:Router

  ){}

  register(){
    console.log('Attempting registration with:', this.user);
    this.auth.register(this.user)
      .subscribe({
        next: (res) => {
          console.log('Registration success:', res);
          alert('User Registered');
          this.router.navigate(['/login']);
        },
        error: (err) => {
          console.error('Registration error details:', err);
          console.error('Status:', err.status);
          console.error('Message:', err.message);
          alert('Registration failed: ' + (err.error || err.message || 'Unknown error'));
        }
      });
  }

}