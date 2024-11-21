import { Component, Input, OnInit } from '@angular/core';
import { HotelService } from '../../services/hotel.service';
import { CommonModule } from '@angular/common';

import { UserType, ApiResponse } from '../../hotel-interface';
import { ActivatedRoute } from '@angular/router';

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

  constructor(
    private route: ActivatedRoute,
    private hotelService: HotelService
  ) { }

  /**
   * Parses the services data and converts it into an array of strings.
   * 
   * @param input - A string or array of strings representing services.
   * @returns An array of services.
   */
  parseServices(input: string | string[] | undefined): string[] {
    if (Array.isArray(input)) {
      return input;
    }
    return input ? input.split(',') : [];
  }

  /**
   * Lifecycle hook that initializes the component by fetching hotel details
   * and subscribing to selected hotel updates.
   */
  ngOnInit(): void {
    const hotelId = 4;  // You can change this to fetch dynamically if needed
    this.getHotelDetails(hotelId);
    this.hotelService.selectedHotel$.subscribe((hotel) => { 
      this.selectedHotel = hotel;
    });
  }

  /**
   * Fetches hotel details based on the provided hotel ID.
   * 
   * @param hotelId - The unique identifier for the hotel to fetch details.
   */
  getHotelDetails(hotelId: number): void {
    this.loading = true;  // Show spinner before data load
    this.hotelService.getHotelDetails(hotelId).subscribe(
      (data: ApiResponse) => {
        this.hotelDetails = data.body || [];
        localStorage.setItem('HotelDetails', JSON.stringify(this.hotelDetails));  // Store data in localStorage
        this.loading = false;  // Hide spinner after data is loaded
        console.log('Hotel Details:', this.hotelDetails);
      },
      (error) => {
        console.error('Error fetching hotel details:', error);
        this.loading = false;  // Hide spinner on error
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
   * 
   * @param index - The index of the image to display.
   */
  goToImage(index: number) {
    this.currentIndex = index;
  }

  /** Advances to the next image in the carousel. */
  nextImage() {
    this.currentIndex = (this.currentIndex + 1) % this.images.length;
  }

  /** Returns to the previous image in the carousel. */
  prevImage() {
    this.currentIndex = (this.currentIndex - 1 + this.images.length) % this.images.length;
  }

}
