import { Component } from '@angular/core';
import { Users } from './users/users';
import { CommonModule } from '@angular/common';
import { Form } from './form/form';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [Users, CommonModule, Form],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  recievedUser: string = "";
  onUserAdded(name: string) {
    console.log("New user added: ", name);
    this.recievedUser = name;
  }
}
