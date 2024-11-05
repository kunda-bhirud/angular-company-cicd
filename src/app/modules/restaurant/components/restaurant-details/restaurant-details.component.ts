import { Component, Input, OnInit } from '@angular/core';
import { RestaurantService } from '../../services/restaurant.service';
import { ActivatedRoute } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-restaurant-details',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './restaurant-details.component.html',
  styleUrls: ['./restaurant-details.component.css']
})
export class RestaurantDetailsComponent implements OnInit {
  restaurantDetails: any[] = [];
  bookingFormVisible: boolean = false;
  loading: boolean = true; // Add loading variable for spinner
  errorMessage: string = ''; // Define errorMessage as a string property
  selectedRestaurant: any;

  constructor(
    private route: ActivatedRoute,
    private restaurantService: RestaurantService
  ) { }

  // Helper function to parse services list from comma-separated string
  parseServices(servicesString: string): string[] {
    return servicesString ? servicesString.split(',') : [];
  }

  ngOnInit(): void {
    this.getRestaurantDetails(1);// Initial fetch for restaurant details
    this.restaurantService.selectedRestaurant$.subscribe((restaurant) => { this.selectedRestaurant = restaurant; });
  }

  getRestaurantDetails(restaurantId: number): void {
    this.loading = true; // Show spinner before data load
    this.restaurantService.getRestaurantDetails(restaurantId).subscribe(
      (response: { body: any }) => {
        if (response && response.body) {
          this.restaurantDetails = response.body.map((item: any) => {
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
          console.log('Restaurant Details:', this.restaurantDetails[0]?.offered_services); // Log the details
        } else {
          console.error('No data found');
        }
        this.loading = false; // Hide spinner after data is loaded
      },
      (error: any) => {
        console.error('Error fetching restaurant details:', error); // Log error if any
        this.errorMessage = 'Error fetching restaurant details. Please try again later.'; // Set the error message
        this.loading = false; // Hide spinner on error
        this.showErrorDialog(this.errorMessage); // Display error dialog
      }
    );
  }

  setErrorMessage(errorMessage: string): void {
    this.errorMessage = errorMessage; // Set the error message string
  }

  showErrorDialog(errorMessage: string): void {
    // Implementation for displaying the error dialog
    console.log('Error Dialog:', errorMessage); // Replace with actual dialog logic
  }

  toggleBookingFormVisibility(): void {
    this.bookingFormVisible = !this.bookingFormVisible;
  }

  // List of image URLs for carousel display
  @Input() images: { url: string }[] = [
    { url: 'https://s3.amazonaws.com/s3hardwareinfo/image1.jpg' },
    { url: 'https://s3.amazonaws.com/s3hardwareinfo/image2.jpg' },
    { url: 'https://s3.amazonaws.com/s3hardwareinfo/image.jpg' }
  ];

  currentIndex = 0;
  goToImage(index: number) {
    this.currentIndex = index;
  }
  nextImage() {
    this.currentIndex = (this.currentIndex + 1) % this.images.length;
  }
  prevImage() {
    this.currentIndex = (this.currentIndex - 1 + this.images.length) % this.images.length;
  }
}
