import { Component, Input, OnInit } from '@angular/core';
import { HotelService } from '../../services/hotel.service';
import { CommonModule } from '@angular/common';
import { UserType, ApiResponse } from '../../hotel-interface';
import { Router } from '@angular/router';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-hotel-details',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './hotel-details.component.html',
  styleUrls: ['./hotel-details.component.css']
})
export class HotelDetailsComponent implements OnInit {
  
  bookingFormVisible = false;
  loading = true;
  selectedHotel: UserType | undefined = undefined;
slideshowInterval: any;
mobileSlideInterval: any;
constructor(
  private route: ActivatedRoute,
  private hotelService: HotelService,
  private router: Router
) {
  
}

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
  mobileImages: string[] = [
    'https://wallpapercave.com/wp/wp3598832.jpg',
    'https://muffingroup.com/blog/wp-content/uploads/2020/10/hotel.jpg',
    'https://images.unsplash.com/photo-1578683010236-d716f9a3f461?w=600',
    'https://wallpapercave.com/wp/wp3598837.jpg'
  ];

  mobileIndex = 0;
    hotelImages: string[] = [
  'assets/hotel1.jpg',
  'assets/hotel2.jpg',
  'assets/hotel3.jpg'
];
  /**
   * Lifecycle hook that initializes the component by fetching hotel details
   * and subscribing to selected hotel updates.
   */
ngOnInit(): void {

  // 1️⃣ Try service first
  this.hotelService.selectedHotel$.subscribe(hotel => {
    if (hotel) {
      this.selectedHotel = hotel;
    }
  });

  // 2️⃣ If refresh happened, load from sessionStorage
  if (!this.selectedHotel) {
    const storedHotel = this.hotelService.getStoredHotel();
    if (storedHotel) {
      this.selectedHotel = storedHotel;
    }
  }

  // 3️⃣ Always call API to update latest details
  this.route.paramMap.subscribe(params => {

    const hotelId = Number(params.get('id'));

    if (hotelId) {
      this.getHotelDetails(hotelId);
    }

  });
   this.startSlideshow();
   this.startMobileSlideshow();
}
startSlideshow() {
  this.slideshowInterval = setInterval(() => {
    this.nextImage();
  }, 3000); // change image every 3 seconds
}
startMobileSlideshow() {
  this.mobileSlideInterval = setInterval(() => {
    this.mobileIndex = (this.mobileIndex + 1) % this.mobileImages.length;
  }, 3000); // change image every 3 seconds
}
  /**
   * Fetches hotel details based on the provided hotel ID.
   * 
   * @param hotelId - The unique identifier for the hotel to fetch details.
   */
getHotelDetails(hotelId: number) {

  this.loading = true;

  this.hotelService.getHotelDetails(hotelId).subscribe({
    next: (response: ApiResponse) => {

      const hotelData = response.body || response.data;

      let apiHotel = Array.isArray(hotelData) ? hotelData[0] : hotelData;

      if (apiHotel) {

        this.selectedHotel = {
          ...this.selectedHotel,
          ...apiHotel
        };

        // store updated version
        this.hotelService.setSelectedHotel(this.selectedHotel);
      }

      this.loading = false;
    },

    error: (error) => {
      console.error("Details API error:", error);
      this.loading = false;
    }
  });

}

  /** Toggles the visibility of the booking form. */
  toggleBookingFormVisibility() {
    this.bookingFormVisible = !this.bookingFormVisible;
  }
  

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
    this.currentIndex = (this.currentIndex + 1) % this.hotelImages.length;
  }

  /** Returns to the previous image in the carousel. */
  prevImage() {
    this.currentIndex = (this.currentIndex - 1 + this.hotelImages.length) % this.hotelImages.length;
  }
}
