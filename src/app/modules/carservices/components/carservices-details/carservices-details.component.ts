import { Component, Input, OnInit } from '@angular/core';
import { CarServicesService } from '../../services/carservices.service';
import { ActivatedRoute } from '@angular/router';
import { CommonModule } from '@angular/common';

import { UserType, ApiResponse } from '../../carservice-interface';

@Component({
  selector: 'app-carservices-details',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './carservices-details.component.html',
  styleUrls: ['./carservices-details.component.css']
})
export class CarServicesDetailsComponent implements OnInit {
  carservicesDetails: UserType[] = [];
  bookingFormVisible: boolean = false;
  loading: boolean = true; 
  errorMessage: string = ''; 
  selectedCarServices: UserType | undefined;
  
  @Input() images: { url: string }[] = [
    { url: 'https://s3.amazonaws.com/s3hardwareinfo/image1.jpg' },
    { url: 'https://s3.amazonaws.com/s3hardwareinfo/image2.jpg' },
    { url: 'https://s3.amazonaws.com/s3hardwareinfo/image.jpg' }
  ];
  currentIndex = 0;
  slideIndex = 0;
  constructor(
    private route: ActivatedRoute,
    private carservicesService: CarServicesService
  ) { }

   /**
   * Parses a comma-separated string into an array of services if it's a string.
   * If it's already an array, it returns it as is.
   *
   * @param {string | string[]} services - The offered services, either as a comma-separated string or an array.
   * @returns {string[]} - An array of services.
   */
  parseServices(services: string | string[]): string[] {
    if (Array.isArray(services)) {
      return services;  // Return as is if already an array
    } else if (typeof services === 'string') {
      return services.split(',').map(service => service.trim());  // Parse the string into an array
    }
    return [];  // Return an empty array if services is neither a string nor an array
  }

  ngOnInit(): void {
    const carservicesId = 3; // Example ID, you can replace it with actual logic
    this.getCarServicesDetails(carservicesId);
    this.carservicesService.selectedCarServices$.subscribe((carservices) => { 
      this.selectedCarServices = carservices; 
      this.showSlides();
    });
  }
  showSlides() {
    const slides = document.getElementsByClassName("mySlides") as HTMLCollectionOf<HTMLElement>;
    for (let i = 0; i < slides.length; i++) {
      slides[i].style.display = "none";  
    }
    this.slideIndex++;
    if (this.slideIndex > slides.length) { this.slideIndex = 1; }    
    slides[this.slideIndex - 1].style.display = "block";  
    setTimeout(() => this.showSlides(), 3000); // Change image every 3 seconds
  }

   /**
   * Fetches car service details based on the provided ID.
   * 
   * @param {number} carservicesId - The ID of the car service to fetch details for.
   */
  getCarServicesDetails(carservicesId: number){
    this.loading = true; // Show spinner before data load
    this.carservicesService.getCarServicesDetails(carservicesId).subscribe(
      (response: ApiResponse) => {
        if (response && response.body) {
          this.carservicesDetails = response.body.map((item: UserType) => ({
            ...item,
            offered_services: this.parseServices(item.offered_services), // Ensure proper array formatting
            mode_of_payment: Array.isArray(item.mode_of_payment)
              ? item.mode_of_payment
              : this.parseJson(item.mode_of_payment),
            facilities: this.parseServices(item.facilities) // Ensure proper array formatting
          }));

          // Store the details in localStorage
          localStorage.setItem('carservicesDetails', JSON.stringify(this.carservicesDetails));
        } else {
          this.setErrorMessage('No data available for car services.');
        }
        this.loading = false; // Hide spinner after data is loaded
      },
      (error: string) => {
        this.setErrorMessage('Error fetching car services details. Please try again later.');
        this.loading = false; // Hide spinner on error
        this.showErrorDialog(this.errorMessage); // Display error dialog
      }
    );
  }

    /**
   * Parses JSON strings into an array format safely.
   * 
   * @param {string} data - The JSON string to parse.
   * @returns {any[]} - The parsed array.
   */
  parseJson(data: string): any[] {
    try {
      return JSON.parse(data || '[]');
    } catch (e) {
      return [];
    }
  }

    /**
   * Sets the error message for display.
   * 
   * @param {string} errorMessage - The error message to display.
   */
  setErrorMessage(errorMessage: string){
    this.errorMessage = errorMessage; 
  }

   /**
   * Displays an error dialog with the provided error message.
   * 
   * @param {string} errorMessage - The error message to display in the dialog.
   */
  showErrorDialog(errorMessage: string){
  }

    /**
   * Toggles the visibility of the booking form.
   */
  toggleBookingFormVisibility(){
    this.bookingFormVisible = !this.bookingFormVisible;
  }

  /**
   * Navigates to the specified image in the carousel.
   * 
   * @param {number} index - The index of the image to navigate to.
   */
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
