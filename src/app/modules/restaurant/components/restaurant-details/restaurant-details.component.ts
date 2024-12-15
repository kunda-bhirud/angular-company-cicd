import { Component, Input, OnInit } from '@angular/core';
import { RestaurantService } from '../../services/restaurant.service';
import { ActivatedRoute } from '@angular/router';
import { CommonModule } from '@angular/common';

import { UserType,ApiResponse } from '../../restaurant-interface';

@Component({
  selector: 'app-restaurant-details',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './restaurant-details.component.html',
  styleUrls: ['./restaurant-details.component.css']
})
export class RestaurantDetailsComponent implements OnInit {
  restaurantDetails: readonly UserType[] = []; // Declare as readonly to ensure immutability
  bookingFormVisible: boolean = false;
  slideIndex = 0;
  loading: boolean = true; // Add loading variable for spinner
  errorMessage: string = ''; // Define errorMessage as a string property
  selectedRestaurant: Readonly<UserType> | undefined = undefined; // Use Readonly to ensure object immutability

  /**
   * Constructor to inject services.
   * @param {ActivatedRoute} route - The activated route for accessing route parameters.
   * @param {RestaurantService} restaurantService - The service responsible for fetching restaurant data.
   */
  constructor(
    private route: ActivatedRoute,
    private restaurantService: RestaurantService
  ) { }

   /**
   * Helper function to parse services list from a comma-separated string.
   * @param {string} servicesString - The comma-separated string of services.
   * @returns {string[]} An array of individual services.
   */
   parseServices(servicesString: string): readonly string[] {
    // Return a new array each time, treating it as immutable
    return servicesString ? servicesString.split(',') : [];
  }

   /**
   * Lifecycle hook that is called on component initialization.
   * Fetches the restaurant details and subscribes to selected restaurant data.
   */
   ngOnInit(): void {
    this.getRestaurantDetails(1);
    this.restaurantService.selectedRestaurant$.subscribe((restaurant) => {
      this.selectedRestaurant = restaurant ? { ...restaurant } : undefined; // Clone object to prevent external mutation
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
   * Fetches the details of a restaurant by its ID.
   * @param {number} restaurantId - The ID of the restaurant whose details are to be fetched.
   */
  getRestaurantDetails(restaurantId: number){
    this.loading = true; // Show spinner before data load
    this.restaurantService.getRestaurantDetails(restaurantId).subscribe(
      (response: ApiResponse) => {
        if (response && response.body) {
          this.restaurantDetails = response.body.map((item) => {
            return {
              ...item,
              offered_services: Array.isArray(item.offered_services)
                ? item.offered_services
                : JSON.parse(item.offered_services || '[]'),  // Parse offered_services
              mode_of_payment: Array.isArray(item.mode_of_payment)
                ? item.mode_of_payment
                : JSON.parse(item.mode_of_payment || '[]'),     // Parse mode_of_payment
              facilities: Array.isArray(item.facilities)
                ? item.facilities
                : JSON.parse(item.facilities || '[]'),          // Parse facilities
              seating_type: Array.isArray(item.seating_type)
                ? item.seating_type
                : JSON.parse(item.seating_type || '[]'),        // Parse seating_type
              gmail: item.gmail ? item.gmail.replace(/"/g, '') : '' // Remove extra quotes from gmail
            };
          });

          // Store the details in localStorage
          localStorage.setItem('restaurantDetails', JSON.stringify(this.restaurantDetails));
        } else {
        }
        this.loading = false; // Hide spinner after data is loaded
      },
      (error: string) => {
        this.errorMessage = 'Error fetching restaurant details. Please try again later.'; // Set the error message
        this.loading = false; // Hide spinner on error
        this.showErrorDialog(this.errorMessage); // Display error dialog
      }
    );
  }

   /**
   * Sets the error message when an error occurs.
   * @param {string} errorMessage - The error message to be set.
   */
  setErrorMessage(errorMessage: string) {
    this.errorMessage = errorMessage; // Set the error message string
  }

  /**
   * Displays an error dialog to the user.
   * @param {string} errorMessage - The message to be displayed in the error dialog.
   */
  showErrorDialog(errorMessage: string){
    // Implementation for displaying the error dialog
  }

  toggleBookingFormVisibility() {
    this.bookingFormVisible = !this.bookingFormVisible;
  }

   /**
   * List of image URLs for carousel display.
   * @type {Array<{ url: string }>}
   */
  @Input() images: { url: string }[] = [
    { url: 'https://s3.amazonaws.com/s3hardwareinfo/image1.jpg' },
    { url: 'https://s3.amazonaws.com/s3hardwareinfo/image2.jpg' },
    { url: 'https://s3.amazonaws.com/s3hardwareinfo/image.jpg' }
  ];

    /**
   * The index of the currently displayed image in the carousel.
   * @type {number}
   */
  currentIndex = 0;

   /**
   * Navigate to a specific image in the carousel based on the provided index.
   * @param {number} index - The index of the image to be displayed.
   */
  goToImage(index: number) {
    this.currentIndex = index;
  }
  /**
   * Display the next image in the carousel.
   */
  nextImage() {
    this.currentIndex = (this.currentIndex + 1) % this.images.length;
  }
   /**
   * Display the previous image in the carousel.
   */
  prevImage() {
    this.currentIndex = (this.currentIndex - 1 + this.images.length) % this.images.length;
  }
}
