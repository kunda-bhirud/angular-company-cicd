// login-page.component.ts

import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { GoogleLoginProvider, FacebookLoginProvider } from 'angularx-social-login';
import { SocialUser } from 'angularx-social-login';
import { SocialAuthService } from 'angularx-social-login';

@Component({
  selector: 'app-login-page',
  templateUrl: './login-page.component.html',
  styleUrls: ['./login-page.component.css'],
})
export class LoginPageComponent {
  email: string = '';
  password: string = '';
  rememberMe: boolean = false;
  user: SocialUser | undefined = undefined;

  constructor(private authService: SocialAuthService) {}

  login(): void {
    if (this.email && this.password) {
      console.log('Email:', this.email);
      console.log('Password:', this.password);
      console.log('Remember Me:', this.rememberMe);
      alert('Login Successful!');
    } else {
      alert('Please fill in all the required fields.');
    }
  }

  loginWithGoogle(): void {
    this.authService.signIn(GoogleLoginProvider.PROVIDER_ID).then((user: SocialUser) => {
      this.user = user;
      console.log('Google User:', user);
      alert('Google Login Successful!');
    }).catch((error: any) => {
      console.error('Google Login Error:', error);
    });
  }

  loginWithFacebook(): void {
    this.authService.signIn(FacebookLoginProvider.PROVIDER_ID).then((user: SocialUser) => {
      this.user = user;
      console.log('Facebook User:', user);
      alert('Facebook Login Successful!');
    }).catch((error: any) => {
      console.error('Facebook Login Error:', error);
    });
  }
}
