import { Component, HostListener, Input, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { NotificationService } from 'src/app/shared/components/notification.service';

@Component({
  selector: 'app-header',
  templateUrl: './header.component.html',
  styleUrls: ['./header.component.css']
})
export class HeaderComponent implements OnInit {
  isSearchVisible: boolean = false;
  isFixed: boolean = false;
  brandConfirmationVisible: boolean =false;
  otpvisible: boolean = false;
  mobileNumber: string = '';
  isLoggedIn: boolean = false;
  isEditingNumber: boolean = false;
  http: any;
  successPopupVisible: boolean = false;
  isProfileOpen: boolean=false;
  profileLogo: string = 'https://cdn-icons-png.flaticon.com/128/6997/6997662.png'; 
  isDropdownVisible: boolean | undefined;
  
  
  // router: any;

  // isDropdownVisible = false;
  // router: any;
  
  
  
  @HostListener('window:scroll', [])
  onWindowScroll() {
    this.isFixed = window.pageYOffset > 100;
  }
    openSearch() {
        this.isSearchVisible = !this.isSearchVisible;
    }
    closeSearch() {
      this.isSearchVisible = false;
  }
  notificationCount: number = 0;
  @Input() currentUrl: string = '';
  toggleSidebar: any;
  ount: number = 0;
  fullName: string = '';
  constructor(private notificationService: NotificationService ,private router: Router) { }
  ngOnInit(): void {
    this.notificationService.notificationCount$.subscribe(count => {
      this.notificationCount = count;
    });
    this.fullName = 'John Doe';
  }
  notificationClicked() {
     this.notificationService.clearNotifications();
  }
//login-signup popup method
  onclick()
  {
    this.brandConfirmationVisible = true;
  }
 // for otp popup
 onLogin(): void {
  if (this.mobileNumber && this.mobileNumber.length === 10 && /^[0-9]+$/.test(this.mobileNumber)) {
    this.otpvisible = true; 
    this.startRetryTimer();
    this.brandConfirmationVisible = false;
  } else {
    alert('Please enter a valid mobile number.');
  }
}

closeOtpPopup(): void {
  this.otpvisible = false; 
}
  // Method for editing mobile number
  editNumber(): void {
    this.isEditingNumber = true;
  }

  saveNumber() {
    if (this.mobileNumber.length === 10) {
      this.isEditingNumber = false;
      this.sendOtp(this.mobileNumber); // Send OTP to the new mobile number
    } else {
      alert('Please enter a valid 10-digit mobile number.');
    }
  }
  retryTime = 56; // Initial retry time in seconds
retryInterval: any; // To store the interval reference

startRetryTimer() {
  this.retryTime = 56; // Reset the timer
  this.retryInterval = setInterval(() => {
    if (this.retryTime > 0) {
      this.retryTime--; // Decrement the timer
    } else {
      clearInterval(this.retryInterval); // Clear the interval when the timer ends
    }
  }, 1000); // Run every second
}

stopRetryTimer() {
  clearInterval(this.retryInterval); // Stop the timer when not needed
}
sendOtp(mobileNumber: string) {
  const payload = { mobileNumber };
  this.http.post('/api/send-otp', payload).subscribe({
    next: (response: any) => {
      console.log('OTP sent successfully:', response);
      this.startRetryTimer(); // Start the retry timer after sending the OTP
    },
    error: (error: any) => {
      console.error('Failed to send OTP:', error);
    }
  });

}
// Method for Continue button
onContinue(): void {
  const otpInputs = document.querySelectorAll('.otp-inputs input');
  const otp = Array.from(otpInputs)
    .map((input: any) => input.value)
    .join('');

  if (otp.length === 6 && /^[0-9]+$/.test(otp)) {
    this.successPopupVisible = true; // Show success popup
    this.isLoggedIn = true; // Set login state
    this.otpvisible = false; // Hide OTP popup
  } else {
    alert('Please enter a valid 6-digit OTP.');
  }
}

// Close success popup
closeSuccessPopup(): void {
  this.successPopupVisible = false;
  this.isLoggedIn = true;    
}

// Show profile popup
showProfilePopup(): void {
  this.isProfileOpen = !this.isProfileOpen;
}

// Close profile popup
closeProfilePopup(): void {
  this.isProfileOpen = false;
}
viewProfile() {
  console.log('Redirect to profile page');
  // You can add routing to navigate to the profile page
}

  toggleDropdown() {
    this.isDropdownVisible = !this.isDropdownVisible;
  }

  navigateTo(route: string) {
    this.isDropdownVisible = false; // Close dropdown
    this.router.navigate([`/${route}`]);
  }

  logOut() {
    this.isDropdownVisible = false; // Close dropdown
    console.log('Logged out');
    // Implement logout logic here (e.g., clearing tokens, redirecting to login)
    this.router.navigate(['/login']);
  }
 
}