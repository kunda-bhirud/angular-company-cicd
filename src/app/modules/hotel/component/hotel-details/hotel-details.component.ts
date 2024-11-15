import { Component, Input, OnInit } from '@angular/core';
import { HotelService } from '../../services/hotel.service';
import { ActivatedRoute } from '@angular/router';
import { CommonModule } from '@angular/common';
import { UserType,ApiResponse } from '../../hotel-interface';

@Component({
  selector: 'app-hotel-details', 
  standalone: true,
  imports: [CommonModule],
  templateUrl: './hotel-details.component.html', 
  styleUrls: ['./hotel-details.component.css'] 
})
export class HotelDetailsComponent implements OnInit { 
  hotelDetails: UserType[] = []; 
  bookingFormVisible: boolean = false;
  loading: boolean = true; // Add loading variable for spinner
  selectedHotel: UserType | undefined = undefined;

    /**
   * Constructor with dependency injection of route and hotel service.
   * @param route Activated route for accessing route parameters
   * @param hotelService Service for fetching hotel data
   */
  constructor(
    private route: ActivatedRoute,
    private hotelService: HotelService 
  ) { }

    /**
   * Splits a services string into an array of individual services.
   * @param servicesString Comma-separated string of services
   * @returns Array of services
   */
  parseServices(servicesString: string): string[] {
    return servicesString ? servicesString.split(',') : [];
  }

   /** Lifecycle hook that initializes the component by fetching hotel details. */
  ngOnInit(): void {
    const hotelId = 4; // You can change this to fetch dynamically if needed
    this.getHotelDetails(hotelId); 
    this.hotelService.selectedHotel$.subscribe((hotel) => { 
      this.selectedHotel = hotel;});
  }

    /**
   * Fetches hotel details from the server and sets loading states.
   * @param hotelId ID of the hotel to fetch details for
   */
  getHotelDetails(hotelId: number): void { 
    this.loading = true; // Show spinner before data load
    this.hotelService.getHotelDetails(hotelId).subscribe( 
      (data:  ApiResponse) => {
        this.hotelDetails = data.body || []; 
        localStorage.setItem('HotelDetails', JSON.stringify(this.hotelDetails)); // Store data in localStorage
        this.loading = false; // Hide spinner after data is loaded
        console.log('Hotel Details:', this.hotelDetails); 
        if (this.hotelDetails.length > 0) {
          this.selectedHotel = this.hotelDetails[0]; // Set selected hotel from the first item
          this.hotelService.setSelectedHotel(this.selectedHotel);
        }
      },
      (error) => {
        console.error('Error fetching hotel details:', error); 
        this.loading = false; // Hide spinner on error
      }
    );
  }

   /** Toggles the visibility of the booking form. */
  toggleBookingFormVisibility(): void {
    this.bookingFormVisible = !this.bookingFormVisible;
  }
  @Input() images: { url: string }[] = [
    { url: 'https://s3.amazonaws.com/s3hardwareinfo/image1.jpg' },
    { url: 'https://s3.amazonaws.com/s3hardwareinfo/image2.jpg' },
    { url: 'https://s3.amazonaws.com/s3hardwareinfo/image.jpg' }
  ];
  currentIndex = 0;

    /**
   * Navigates to a specific image in the carousel.
   * @param index Index of the image to navigate to
   */
  goToImage(index: number) {
    this.currentIndex = index;
  }
   /** Navigates to the next image in the carousel. */
  nextImage() {
    this.currentIndex = (this.currentIndex + 1) % this.images.length;
  }

    /** Navigates to the previous image in the carousel. */
  prevImage() {
    this.currentIndex = (this.currentIndex - 1 + this.images.length) % this.images.length;
  }
}