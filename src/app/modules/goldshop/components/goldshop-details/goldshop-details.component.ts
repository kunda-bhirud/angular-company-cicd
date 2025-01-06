import { Component, Input, OnInit, TemplateRef, ViewChild } from '@angular/core';
import { GoldshopService } from '../../services/goldshop.service';
import { ActivatedRoute } from '@angular/router';
import { CommonModule } from '@angular/common';
import { GoldshopUserType } from '../../goldshop-interface';

@Component({
  selector: 'app-goldshop-details',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './goldshop-details.component.html',
  styleUrls: ['./goldshop-details.component.css']
})
export class GoldshopDetailsComponent implements OnInit {
  /** Holds the goldshop details fetched from the service */
  goldshopDetails: readonly GoldshopUserType[] = [];

  /** Holds paged sections of goldshop data (for pagination) */
  pagedSections: GoldshopUserType[] = [];

  /** Indicates whether the booking form is visible or not */
  bookingFormVisible: boolean = false;

  /** Template reference for the error dialog */
  @ViewChild('errorDialog') errorDialog!: TemplateRef<string>;

  /** Holds the error message to be displayed */
  errorMessage: string = '';

  /** Dialog service used for displaying the error dialog */
  dialog: any; // Changed to `any` since it's not defined

  /** Loading state indicator */
  loading: boolean = true;

  /** Holds the uploaded images URLs */
  uploadedImages: string[] = [];

  /** Success message to display after image upload */
  successMessage: string = '';

  /** Holds the selected goldshop details */
  selectedGoldshop: GoldshopUserType | undefined;

  /** Holds the default images used in the component */
  @Input() images: { url: string }[] = [
    { url: 'https://s3.amazonaws.com/s3hardwareinfo/image1.jpg' },
    { url: 'https://s3.amazonaws.com/s3hardwareinfo/image2.jpg' },
    { url: 'https://s3.amazonaws.com/s3hardwareinfo/image.jpg' }
  ];

  /** Index of the current image being displayed */
  currentIndex = 0;
  slideIndex = 0;

  constructor(
    private route: ActivatedRoute,
    private goldshopService: GoldshopService
  ) {}

  /**
   * Utility function to ensure a value is an array of strings.
   * @param value - String or array of strings or undefined
   * @returns {string[]} - Array of strings
   * If the value is a string, it splits it into an array of strings; 
   * if it's an array of strings, it returns as is. Otherwise, returns an empty array.
   */
  ensureArray(value: string | string[] | undefined): string[] {
    if (Array.isArray(value)) {
      return value; // Return the array as is
    } else if (typeof value === 'string') {
      return value.split(/,\s*/); // Split the string by commas and return an array
    } else {
      return []; // Return an empty array if undefined or invalid
    }
  }

  /**
   * Parses a services string into an immutable array.
   * @param {string} servicesString - A string containing comma-separated services
   * @returns {readonly string[]} - Immutable array of services
   * This function ensures the returned array is frozen (immutable).
   */
  parseServices(servicesString: string): readonly string[] {
    return servicesString ? Object.freeze(servicesString.split(/,\s*/)) : []; // Ensuring immutability
  }

  ngOnInit(): void {
    this.getGoldshopDetails(1); // Fetch the goldshop details on component initialization
    this.goldshopService.selectedGoldshop$.subscribe((goldshop) => {
      this.selectedGoldshop = goldshop; // Listen for selected goldshop changes
      this.showSlides();
    });
  }

  showSlides() {
    const slides = document.getElementsByClassName("mySlides") as HTMLCollectionOf<HTMLElement>;
  
    for (let i = 0; i < slides.length; i++) {
      slides[i].classList.remove("active");  // Remove active class from all images
    }
  
    this.slideIndex++;
    if (this.slideIndex > slides.length) {
      this.slideIndex = 1;  // Reset to the first image after the last one
    }
  
    slides[this.slideIndex - 1].classList.add("active");  // Add active class to the current image
    setTimeout(() => this.showSlides(), 3000);  // Change image every 3 seconds
  }
  /**
   * Toggles the visibility of the booking form.
   * This method is used to show or hide the booking form.
   */
  toggleBookingFormVisibility() {
    this.bookingFormVisible = !this.bookingFormVisible;
  }

  /**
   * Fetches the details for a specific goldshop.
   * @param {number} goldshopId - ID of the goldshop
   * @returns {void} - This method does not return anything.
   * It fetches data using the GoldshopService and updates the component state.
   */
  getGoldshopDetails(goldshopId: number) {
    this.loading = true; // Start loading indicator
    this.goldshopService.getGoldshopDetails(goldshopId).subscribe(
      (data: { body: GoldshopUserType[] }) => {
        if (data.body && data.body.length > 0) {
          const item = data.body[0];
  
          // Transform offered_services and type into arrays
          const updatedDetails: GoldshopUserType = {
            ...item,
            offered_services: this.ensureArray(item.offered_services),
            type: this.ensureArray(item.type),
            shop_website: item.shop_website || '', // Ensure a fallback if shop_website is undefined
            created_at: item.created_at || '' // Ensure a fallback if created_at is undefined
          };
  
          // Update the goldshopDetails array immutably
          this.goldshopDetails = [...this.goldshopDetails, updatedDetails];
  
          // Store the details in localStorage
          localStorage.setItem('goldshopDetails', JSON.stringify(this.goldshopDetails));
        } else {
          console.warn('No goldshop details found.');
        }
        this.loading = false; // Stop loading indicator
      },
      (error) => {
        this.errorMessage = 'Error fetching goldshop details. Please try again later.';
        this.loading = false;
        this.showErrorDialog(this.errorMessage); // Show the error dialog
      }
    );
  }
  
  

  /**
   * Sets the error message to display.
   * @param {string} errorMessage - The error message to be displayed
   */
  setErrorMessage(errorMessage: string) {
    this.errorMessage = errorMessage;
  }

  /**
   * Displays the error dialog with the specified message.
   * @param {string} errorMessage - The error message to be displayed
   */
  showErrorDialog(errorMessage: string) {
    if (this.dialog) {
      this.dialog.open(this.errorDialog, {
        data: { message: errorMessage }
      });
    } else {
    }
  }

  /**
   * Closes the error dialog if it is open.
   */
  closeErrorDialog() {
    if (this.dialog) {
      this.dialog.closeAll();
    } else {
    }
  }

  /**
   * Handles image file selection and displays the selected images.
   * @param {Event} event - The change event from the file input
   * @returns {void} - This method does not return anything.
   * It reads the selected files and updates the uploadedImages array.
   */
  onFileChange(event: Event) {
    const input = event.target as HTMLInputElement;

    if (input.files) {
      const files = Array.from(input.files);
      // Create a new array, preserving immutability
      const newImages = files.map((file) => {
        const reader = new FileReader();
        return new Promise<string>((resolve) => {
          reader.onload = (e: ProgressEvent<FileReader>) => {
            if (e.target?.result) {
              resolve(e.target.result as string);
            }
          };
          reader.readAsDataURL(file);
        });
      });

      // Once all files are read, update the state immutably
      Promise.all(newImages).then((imageUrls) => {
        this.uploadedImages = [...this.uploadedImages, ...imageUrls];
        this.successMessage = 'Photo uploaded successfully!';
      });
    }
  }

  /**
   * Updates the current image index to view a specific image.
   * @param {number} index - The index of the image to view
   */
  goToImage(index: number) {
    this.currentIndex = index;
  }

  /**
   * Goes to the next image in the images array.
   * Wraps around to the first image when at the end.
   */
  nextImage() {
    this.currentIndex = (this.currentIndex + 1) % this.images.length;
  }

  /**
   * Goes to the previous image in the images array.
   * Wraps around to the last image when at the beginning.
   */
  prevImage() {
    this.currentIndex = (this.currentIndex - 1 + this.images.length) % this.images.length;
  }
}
