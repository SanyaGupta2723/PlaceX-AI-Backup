
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './register.html',
  styleUrl: './register.css'
})
export class Register {
  role: 'Student' | 'Recruiter' = 'Student';

  fullName = '';
  email = '';
  password = '';
  confirmPassword = '';

  branch = '';
  cgpa: number | null = null;
  graduationYear: number | null = 2027;

  companyName = '';
  designation = '';

  message = '';
  messageType: 'success' | 'error' = 'error';

  onRegister() {
    this.message = '';

    if (this.password.length < 8) {
      this.message = 'Password must contain at least 8 characters.';
      return;
    }

    if (this.password !== this.confirmPassword) {
      this.message = 'Passwords do not match.';
      return;
    }

    if (this.role === 'Student' &&
      (this.cgpa === null || this.cgpa < 0 || this.cgpa > 10)) {
      this.message = 'Please enter a valid CGPA between 0 and 10.';
      return;
    }

    this.messageType = 'success';
    this.message = 'Form validated successfully. Backend registration will be connected next.';
  }
}
