// src/app/app.component.ts
import { Component } from '@angular/core';
import { ApiService } from './services/api.service';

@Component({
  selector: 'app-root',
  template: `
    <h1>{{ message }}</h1>
    <button (click)="fetchHello()">Get Hello</button>
    <button (click)="sendData()">Send Data</button>
  `
})
export class AppComponent {
  message = "Waiting for server...";

  constructor(private apiService: ApiService) {}

  fetchHello() {
    this.apiService.getHello().subscribe(res => {
      this.message = res.message;
    });
  }

  sendData() {
    this.apiService.sendData("Mohit").subscribe(res => {
      this.message = res.message;
    });
  }
}
