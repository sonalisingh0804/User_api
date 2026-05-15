import { Component } from '@angular/core';

import { FormsModule } from '@angular/forms';

import { Router } from '@angular/router';

import { AuthService } from '../services/auth';

@Component({

  selector: 'app-login',

  standalone: true,

  imports: [FormsModule],

  templateUrl: './login.html',

  styleUrls: ['./login.css']

})

export class LoginComponent {

  user = {

    email:'',
    password:''

  };

  constructor(

    private auth:AuthService,
    private router:Router

  ){}

  login(){

    this.auth.login(this.user)

    .subscribe((res:any)=>{

      if(res.success){

        localStorage.setItem(
          "user",
          JSON.stringify(res.user)
        );

        this.router.navigate(['/profile']);

      }

      else{

        alert(res.message);

      }

    });

  }

}