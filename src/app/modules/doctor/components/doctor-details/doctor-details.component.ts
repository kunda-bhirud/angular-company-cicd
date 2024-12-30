import { Component, Input, OnInit, TemplateRef, ViewChild } from '@angular/core';
import { DoctorsService } from '../../services/doctors.service';
import { ActivatedRoute } from '@angular/router';

import { UserType,ApiResponse } from '../../doctor-interface';

@Component({
  selector: 'app-doctor-details',
  templateUrl: './doctor-details.component.html',
  styleUrls: ['./doctor-details.component.css']
})
export class DoctorDetailsComponent implements OnInit{
  hospitalDetails: UserType[] = [];  
  pagedSections: UserType[] = []; 
  bookingFormVisible: boolean = false;
  selectedDoctor: UserType | undefined;
  successMessage: string | undefined;
  uploadedImages: string[] = [];
  dialog: any;
  myIndex: number = 0;

  constructor(private route: ActivatedRoute, private doctorsService: DoctorsService) { }

 /** Lifecycle hook that is called after the component is initialized. */
 ngOnInit(): void {
  this.getHospitalDetails(1);
  this.doctorsService.selectedDoctor$.subscribe((doctor) => {
    this.selectedDoctor = doctor;
    this.carousel();
  });
}

carousel(): void {
  const slides: HTMLCollectionOf<HTMLElement> = document.getElementsByClassName('mySlides') as HTMLCollectionOf<HTMLElement>;
  for (let i = 0; i < slides.length; i++) {
    slides[i].style.display = 'none';
  }
  this.myIndex++;
  if (this.myIndex > slides.length) { this.myIndex = 1; }
  slides[this.myIndex - 1].style.display = 'block';
  setTimeout(() => this.carousel(), 2000); // Change image every 2 seconds
}


    /**
   * Parses a string of services into an array of strings.
   * @param value The services string to parse.
   * @returns An array of services.
   */
  parseServices(value: string | undefined): string[] {
    if (!value) return [];
    return value
      .replace(/^\[|\]$/g, '') // Remove square brackets from the beginning and end
      .replace(/"/g, '') // Remove double quotes
      .split(',') // Split by commas into an array
      .map(service => service.trim()); // Trim whitespace from each item
  }
  
 

 
 


   /** Toggles the visibility of the booking form. */
  toggleBookingFormVisibility(){
    this.bookingFormVisible = !this.bookingFormVisible;
  }

    /**
   * Fetches hospital details by hospitalId and stores them in the component.
   * @param hospitalId The ID of the hospital to fetch details for.
   */
  getHospitalDetails(hospitalId: number){
    this.doctorsService.getHospitalDetails(hospitalId).subscribe(
      (data: ApiResponse) => {
        if (data && data.body) {
          this.hospitalDetails = data.body || []; // Correctly typed as UserType[]
          localStorage.setItem('HospitalDetails', JSON.stringify(this.hospitalDetails));
        }
      },
      (error: string) => {
      }
    );
  }

 /**
   * Displays an error dialog with a specific message.
   * @param errorMessage Message to display in the error dialog.
   */
showErrorDialog(errorMessage: string){
  this.dialog.open(this.errorDialog, {
    data: { message: errorMessage },
  });
}
  errorDialog(errorDialog: any, arg1: { data: { message: string; }; }) {
    throw new Error('Method not implemented.');
  }

/**
 * Closes all open dialogs.
 */
closeErrorDialog(){
  this.dialog.closeAll();
}

/**
 * Handles the file input change event for uploading images.
 * @param event Event object from the file input.
 */
onFileChange(event: Event){
  const input = event.target as HTMLInputElement;

  if (input.files) {
    const files = Array.from(input.files);
    this.uploadedImages = [];

    files.forEach(file => {
      const reader = new FileReader();
      reader.onload = (e: ProgressEvent<FileReader>) => {
        const result = e.target?.result as string;
        if (result) {
          this.uploadedImages.push(result);
          this.successMessage = 'Photo uploaded successfully!';
        }
      };
      reader.readAsDataURL(file);
    });
  }
}
paymentMethods = [
  { name: 'AskME Wallet', icon: 'assets/11500009 (1).png' },
  { name: 'Credit/Debit Card', icon: 'assets/8983163.png' },
  { name: 'Phone Pe', icon: 'assets/OIP.jpeg' },
  { name: 'Cash on Delivery', icon: 'assets/1052866.png' },
  { name: 'Google Pay', icon: 'assets/google-pay-logo-transparent-free-png.webp' },

];

selectedMethod = 'Cash on Delivery';

/** 
 * Array of images to display in the carousel.
 */
@Input() images: { url: string }[] = [
  { url: 'https://s3.amazonaws.com/s3hardwareinfo/image1.jpg' },
  { url: 'https://s3.amazonaws.com/s3hardwareinfo/image2.jpg' },
  { url: 'https://s3.amazonaws.com/s3hardwareinfo/image.jpg' }
];

/** Index to track the current image in the carousel */
currentIndex = 0;

/**
 * Navigates to a specific image in the carousel.
 * @param index Index of the image to navigate to.
 */
goToImage(index: number) {
  this.currentIndex = index;
}

/**
 * Navigates to the next image in the carousel.
 */
nextImage() {
  this.currentIndex = (this.currentIndex + 1) % this.images.length;
}

/**
 * Navigates to the previous image in the carousel.
 */
prevImage() {
  this.currentIndex = (this.currentIndex - 1 + this.images.length) % this.images.length;
}  
  
}