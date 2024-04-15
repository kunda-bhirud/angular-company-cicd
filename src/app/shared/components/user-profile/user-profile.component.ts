import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-user-profile',
  templateUrl: './user-profile.component.html',
  styleUrls: ['./user-profile.component.css']
})
export class UserProfileComponent {


  fullName: string = 'John Doe';
  profilePictureUrl: string = 'path/to/profile-picture.jpg';
  bio: string = 'Fabric Seller';
  email: string = 'john.doe@example.com';
  phoneNumber: string = '+1 (123) 456-7890';
  socialMediaHandles: { name: string; url: string; iconSrc: string }[] = [
    { name: 'Twitter', url: 'https://twitter.com/example', iconSrc: './assets/twitter.png' },
    { name: 'Facebook', url: 'https://facebook.com/example', iconSrc: './assets/facebook.png' },
    { name: 'Instagram', url: 'https://instagram.com/example', iconSrc: './assets/instagram.png' },

  ];

  editMode: boolean = false;
  editedFullName: string = '';

  constructor(private router: Router) { }

 
  isSidebarOpen: boolean = true;
 
  toggleSidebar() {
    this.isSidebarOpen = !this.isSidebarOpen;
  }

  
closeProfile() {
 
  this.router.navigateByUrl('/');
}

toggleEditMode(): void {
  this.editMode = !this.editMode;
  if (this.editMode) {
    // Initialize edited fields with current values
    this.editedFullName = this.fullName;
    // Initialize other edited fields with current values
  }
}

saveChanges(): void {
  // Save changes to profile information
  this.fullName = this.editedFullName;
  // Update other profile information with edited values
  this.toggleEditMode();
}

cancelEdit(): void {
  // Cancel editing and revert changes
  this.toggleEditMode();
}
}