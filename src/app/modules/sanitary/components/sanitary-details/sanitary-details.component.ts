import { Component, Input, OnInit } from '@angular/core';
import { SanitaryService } from '../../services/sanitary.service';
import { ActivatedRoute } from '@angular/router';
import { CommonModule } from '@angular/common';

import { UserType,ApiResponse } from '../../sanitary-interface';

@Component({
  selector: 'app-sanitary-details',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './sanitary-details.component.html',
  styleUrls: ['./sanitary-details.component.css']
})
export class SanitaryDetailsComponent implements OnInit {
  sanitaryDetails: UserType[] = [];
  bookingFormVisible: boolean = false;
  loading: boolean = true; // Add loading variable for spinner
  errorMessage: string = ''; // Define errorMessage as a string property
  selectedSanitary: UserType | undefined;

  constructor(
    private route: ActivatedRoute,
    private sanitaryService: SanitaryService
  ) { }

   /**
   * Parses a comma-separated service string into an array of services.
   * @param servicesString - Comma-separated string of services.
   * @returns Array of services.
   */
  parseServices(servicesString: string): string[] {
    return servicesString ? servicesString.split(',') : [];
  }

    /**
   * Lifecycle hook called on component initialization.
   * Fetches sanitary details and subscribes to selected sanitary changes.
   */
  ngOnInit(): void {
      this.getSanitaryDetails(2);
      this.sanitaryService.selectedSanitary$.subscribe((sanitary) => { this.selectedSanitary = sanitary;});
  }

    /**
   * Lifecycle hook called on component initialization.
   * Fetches sanitary details and subscribes to selected sanitary changes.
   */
  getSanitaryDetails(sanitaryId: number): void {
    this.loading = true; // Show spinner before data load
    this.sanitaryService.getSanitaryDetails(sanitaryId).subscribe(
      (response: ApiResponse) => {
        if (response && response.body) {
          this.sanitaryDetails = response.body.map((item: UserType) => {
            return {
              ...item,
              offered_services: Array.isArray(item.offered_services)
                 ? item.offered_services
                 : JSON.parse(item.offered_services || '[]'),  // Parse offered_services as an array or return an empty array
  
              mode_of_payment: Array.isArray(item.mode_of_payment)
                 ? item.mode_of_payment
                 : JSON.parse(item.mode_of_payment || '[]'),   // Parse mode_of_payment as an array or return an empty array
              gmail: item.gmail ? item.gmail.replace(/"/g, '') : '' // Remove extra quotes from gmail
            };
          });
  
          // Store the details in localStorage
          localStorage.setItem('sanitaryDetails', JSON.stringify(this.sanitaryDetails));
          console.log('Sanitary Details:', this.sanitaryDetails[0]?.offered_services); // Log the details
        } else {
          console.error('No data found');
        }
        this.loading = false; // Hide spinner after data is loaded
      },
      (error: string) => {
        console.error('Error fetching sanitary details:', error); // Log error if any
        this.errorMessage = 'Error fetching sanitary details. Please try again later.'; // Set the error message
        this.loading = false; // Hide spinner on error
        this.showErrorDialog(this.errorMessage); // Display error dialog
      }
    );
  }

    /**
   * Sets the error message for display in the component.
   * @param errorMessage - The error message to display.
   */
  setErrorMessage(errorMessage: string): void {
    this.errorMessage = errorMessage; // Set the error message string
  }

   /**
   * Displays an error dialog with the provided error message.
   * @param errorMessage - The error message to display in the dialog.
   */
  showErrorDialog(errorMessage: string): void {
    // Implementation for displaying the error dialog
    console.log('Error Dialog:', errorMessage); // Replace with actual dialog logic
  }

   /** Toggles the visibility of the booking form. */
  toggleBookingFormVisibility(): void {
    this.bookingFormVisible = !this.bookingFormVisible;
  }

   /**  Toggles the visibility of the booking form. */
  @Input() images: { url: string }[] = [
    { url: 'https://s3.amazonaws.com/s3hardwareinfo/image1.jpg' },
    { url: 'https://s3.amazonaws.com/s3hardwareinfo/image2.jpg' },
    { url: 'https://s3.amazonaws.com/s3hardwareinfo/image.jpg' }
  ];
  /** Index of the currently displayed image */
  currentIndex = 0;

   /**
   * Changes the displayed image to the specified index.
   * @param index - The index of the image to display.
   */
  goToImage(index: number) {
    this.currentIndex = index;
  }

   /** Advances to the next image in the image array. */
  nextImage() {
    this.currentIndex = (this.currentIndex + 1) % this.images.length;
  }

   /** Goes back to the previous image in the image array. */
  prevImage() {
    this.currentIndex = (this.currentIndex - 1 + this.images.length) % this.images.length;
  }
}
