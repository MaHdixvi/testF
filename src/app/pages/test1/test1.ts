import { Component, OnInit } from '@angular/core';
import {
  FormBuilder,
  FormGroup,
  Validators,
  ReactiveFormsModule,
} from '@angular/forms';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterModule } from '@angular/router';
import { Router } from 'express';
import { UserService } from '../../core/services/user/user';
import { UserDto } from '../../core/models/user_model';

@Component({
  selector: 'app-test1',
  standalone: true,
  imports: [ReactiveFormsModule, CommonModule, RouterModule],
  templateUrl: './test1.html',
  styleUrl: './test1.css',
})
export class Test1 implements OnInit {
  users!: UserDto[];
  userForm: FormGroup;
  submitted = false;
  url: any;
  constructor(
    private fb: FormBuilder,
    private router: ActivatedRoute,
    private Userserv: UserService
  ) {
    this.userForm = this.fb.group({
      name: ['', [Validators.required, Validators.minLength(3)]],
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required, Validators.minLength(6)]],
    });
  }
  ngOnInit(): void {
    this.url = this.router.url;
    console.log(
      this.Userserv.getusers().subscribe((x) => {
        console.log(x);
        this.users = x;
        console.log(this.users)
      })
    );
  }

  onSubmit() {
    this.submitted = true;
    if (this.userForm.valid) {
      // ارسال داده‌ها یا هر عملیات دیگر
      console.log(this.userForm.value);
      this.userForm.reset();
      this.submitted = false;
    }
  }
}
