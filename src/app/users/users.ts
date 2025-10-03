import { CommonModule } from '@angular/common';
import { Component, Input } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
@Component({
  selector: 'app-users',
  standalone: true,
  imports: [CommonModule, CommonModule, FormsModule, MatIconModule, MatButtonModule],
  templateUrl: './users.html',
  styleUrl: './users.css'
})
export class Users {
  users: string[] = ["user", "admin", "guest"];
  update: boolean = false;
  editingIndex: number | null = null;
  editingValue: string = "";
  @Input() user: string = "";

  ngOnChanges() {
    if (this.user.trim()) {
      this.users.push(this.user);
    }
  }
  deleteUser(index: number) {
    this.users = this.users.filter((_, i) => i !== index);
  }
  updateUser(name: string) {
    this.user = name;
  }
  startEdit(index: number) {
    this.editingValue = this.users[index]
    this.editingIndex = index;
  }
  saveEdit() {
    if (this.editingValue.length > 0 && this.editingIndex !== null) {
      this.users[this.editingIndex] = this.editingValue;
    }
    this.editingIndex = null;
    this.editingValue = "";
  }
}
