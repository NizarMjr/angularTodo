import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Output } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';


@Component({
  selector: 'app-form',
  imports: [FormsModule, CommonModule, MatButtonModule, MatIconModule],
  templateUrl: './form.html',
  styleUrl: './form.css'
})
export class Form {
  name: string = "";
  @Output() newUser = new EventEmitter<string>()

  onSubmit() {
    if (this.name.trim()) {
      this.newUser.emit(this.name);
      this.name = "";
    }

  }
}
