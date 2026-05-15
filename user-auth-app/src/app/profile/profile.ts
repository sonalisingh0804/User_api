import { Component, OnInit } from '@angular/core';

import { CommonModule } from '@angular/common';

import { FormsModule } from '@angular/forms';

import { AuthService } from '../services/auth';

@Component({

  selector: 'app-profile',

  standalone: true,

  imports: [

    CommonModule,
    FormsModule

  ],

  templateUrl: './profile.html',

  styleUrls: ['./profile.css']

})

export class ProfileComponent implements OnInit {

  users:any = [];

  user = {

    name:'',
    email:'',
    password:''

  };

  editId:any = null;

  constructor(private auth:AuthService){}

  ngOnInit(){

    this.getUsers();

  }



  getUsers(){

    this.auth.getUsers()

    .subscribe((res:any)=>{

      this.users = res;

    });

  }



  addUser(){

    if(this.editId){

      this.auth.updateUser(

        this.editId,
        this.user

      ).subscribe(()=>{

        alert("User Updated");

        this.getUsers();

        this.resetForm();

      });

    }

    else{

      this.auth.register(this.user)

      .subscribe(()=>{

        alert("User Added");

        this.getUsers();

        this.resetForm();

      });

    }

  }



  editUser(u:any){

    this.editId = u._id;

    this.user = {

      name:u.name,
      email:u.email,
      password:u.password

    };

  }



  deleteUser(id:any){

    this.auth.deleteUser(id)

    .subscribe(()=>{

      alert("User Deleted");

      this.getUsers();

    });

  }



  resetForm(){

    this.editId = null;

    this.user = {

      name:'',
      email:'',
      password:''

    };

  }

}