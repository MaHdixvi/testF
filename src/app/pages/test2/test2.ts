import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-test2',
  imports: [CommonModule],
  templateUrl: './test2.html',
  styleUrl: './test2.css'
})
export class Test2 implements OnInit {
  stateData: any;

  constructor() {}

  ngOnInit() {
    this.stateData = history.state;
    console.log('History stateData:', history.state);
  }
}
