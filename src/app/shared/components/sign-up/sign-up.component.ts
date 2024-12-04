import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-sign-up',
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: './sign-up.component.html',
  styleUrls: ['./sign-up.component.css']
})
export class SignUpComponent {
  fullName: string = '';
  email: string = '';
  password: string = '';
  isLowerCase: boolean = false;
  isUpperCase: boolean = false;
  isNumber: boolean = false;
  isSpecialChar: boolean = false;
  isLengthValid: boolean = false;

  validatePassword() {
    // Check for lowercase letter
    this.isLowerCase = /[a-z]/.test(this.password);

    // Check for uppercase letter
    this.isUpperCase = /[A-Z]/.test(this.password);

    // Check for number
    this.isNumber = /\d/.test(this.password);

    // Check for special character
    this.isSpecialChar = /[@$!%*?&]/.test(this.password);

    // Check for length
    this.isLengthValid = this.password.length >= 8;
  }
}
