import { Component, Input, OnInit, OnDestroy, ViewChild, TemplateRef, ChangeDetectorRef } from '@angular/core';
import { HotelService } from '../../services/hotel.service';
import { ActivatedRoute, Router } from '@angular/router';
import { Subscription } from 'rxjs';
import { MatDialog } from '@angular/material/dialog';
import { CommonModule } from '@angular/common';

import { UserType, ApiResponse } from '../../hotel-interface'; 

@Component({
  selector: 'app-hotel-list', 
  standalone: true,
  imports: [CommonModule],
  templateUrl: './hotel-list.component.html', 
  styleUrl: './hotel-list.component.css' 
})
export class HotelListComponent implements OnInit, OnDestroy {
  hotelList: UserType[] = []; 
  displayedHotelList: UserType[] = []; 
  hotelId: number | undefined; 
  isShaking: boolean = false;
  loading: boolean = true;
  dataLoaded: boolean = false;
  private routeSubscription!: Subscription;

  currentPage = 1;
  pageSize = 10;
  totalPages = 3;

  @ViewChild('errorDialog') errorDialog!: TemplateRef<string>;
  errorMessage: string = '';

  @Input() images: { url: string }[] = [
    { url: 'https://dwgyu36up6iuz.cloudfront.net/heru80fdn/image/upload/c_fill,d_placeholder_architecturaldigest.png,fl_progressive,g_face,h_1080,q_80,w_1920/v1511988618/architecturaldigest_Most-Beautiful-Public-High-Schools-in-America.jpg?mbid=social_retweet' },
    { url: 'https://dwgyu36up6iuz.cloudfront.net/heru80fdn/image/upload/c_fill,d_placeholder_architecturaldigest.png,fl_progressive,g_face,h_1080,q_80,w_1920/v1511988618/architecturaldigest_Most-Beautiful-Public-High-Schools-in-America.jpg?mbid=social_retweet' },
    { url: 'https://dwgyu36up6iuz.cloudfront.net/heru80fdn/image/upload/c_fill,d_placeholder_architecturaldigest.png,fl_progressive,g_face,h_1080,q_80,w_1920/v1511988618/architecturaldigest_Most-Beautiful-Public-High-Schools-in-America.jpg?mbid=social_retweet' }
  ];

  currentIndex = 0;
  autoSwipeInterval: number | undefined;
  loadedPages: Set<number> = new Set();
  specializationId: number = 1;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private hotelService: HotelService, 
    private cdr: ChangeDetectorRef,
    public dialog: MatDialog
  ) {}

  /** Initializes the component and loads initial hotel data. */
  ngOnInit(): void {
    this.loading = true;
    this.loadHotelInfo(1); 
  }

  /**
   * Loads hotel information from the server or local storage.
   * @param specializationId - The ID of the specialization to filter the hotels.
   */
  loadHotelInfo(specializationId: number) {
    const cachedHotel = localStorage.getItem('hotelInfo');
    if (cachedHotel) {
      this.hotelList = JSON.parse(cachedHotel); 
      this.displayedHotelList = this.hotelList.slice(0, this.pageSize); 
      this.loading = false;
      this.dataLoaded = true;
    } else {
      this.hotelService.getHotelInfo(specializationId).subscribe( 
        (response: ApiResponse) => {
          console.log('Hotel Information:', response); 
          this.hotelList = response.body || response; 
          this.displayedHotelList = this.hotelList.slice(0, this.pageSize); 
          localStorage.setItem('hotelInfo', JSON.stringify(this.hotelList)); 
          this.loading = false;
          this.dataLoaded = true;
        },
        (error) => {
          console.error('Error fetching hotel information:', error); 
          this.errorMessage = 'Error loading hotel data'; 
          this.loading = false;
          this.showErrorDialog(this.errorMessage); 
        }
      );
    }
  }

  /** Cleans up resources on component destruction. */
  ngOnDestroy() {
    if (this.autoSwipeInterval) {
      clearInterval(this.autoSwipeInterval);
    }
    if (this.routeSubscription) {
      this.routeSubscription.unsubscribe();
    }
    window.removeEventListener('scroll', this.scrollHandler.bind(this));
  }

  /** Additional methods simplified with the void return type removed **/
  goToImage(index: number) {
    this.currentIndex = index;
  }

  /** Displays the next image in the carousel. */
  nextImage() {
    this.currentIndex = (this.currentIndex + 1) % this.images.length;
  }

  /** Displays the previous image in the carousel. */
  prevImage() {
    this.currentIndex = (this.currentIndex - 1 + this.images.length) % this.images.length;
  }

  /**
   * Loads data for a specific page.
   * @param page - Page number to load.
   */
  loadPage(page: number) {
    if (page <= this.totalPages && !this.loadedPages.has(page)) {
      this.loading = true;
      const startIndex = (page - 1) * this.pageSize;
      const endIndex = Math.min(page * this.pageSize, this.hotelList.length); 
      const pageData = this.hotelList.slice(startIndex, endIndex); 
  
      if (page === 1) {
        this.displayedHotelList = pageData; 
      } else {
        this.displayedHotelList = [...this.displayedHotelList, ...pageData]; 
      }
  
      this.loadedPages.add(page);
      this.loading = false;
    }
  }

  /** Handles scroll events to implement infinite scrolling. */
  scrollHandler() {
    const scrollThreshold = 100;
    const scrollPosition = window.pageYOffset + window.innerHeight;
    const documentHeight = document.documentElement.scrollHeight;
  
    if (scrollPosition + scrollThreshold >= documentHeight && !this.loading && this.currentPage < this.totalPages) {
      this.currentPage++;
      this.loading = true;
      this.loadPage(this.currentPage);
  
      setTimeout(() => {
        this.loading = false;
      }, 1000);
    }
  }

  /**
   * Opens a WhatsApp chat with the given phone number.
   * @param whatsappNumber - WhatsApp number to contact.
   */
  openWhatsAppChat(whatsappNumber: string) {
    const whatsappUrl = `https://wa.me/${whatsappNumber}`;
    window.open(whatsappUrl, '_blank');
  }

    /**
   * Initiates a phone call to the given contact number.
   * @param contactNumber - Phone number to call.
   */
  makePhoneCall(contactNumber: string) {
    const phoneUrl = `tel:${contactNumber}`;
    window.location.href = phoneUrl;
  }

  /**
   * Displays an error dialog with the given message.
   * @param errorMessage - Error message to display.
   */
  showErrorDialog(errorMessage: string) {
    this.dialog.open(this.errorDialog, {
      data: { message: errorMessage },
    });
  }

  /** Closes all open error dialogs. */
  closeErrorDialog() {
    this.dialog.closeAll();
  }

    /**
   * Checks if the current day is a weekday.
   * @param day - The day to check (e.g., 'Monday').
   * @returns True if it's a weekday, false otherwise.
   */
  isWeekday(day: string): boolean {
    const date = new Date();
    const dayOfWeek = date.getDay();
    const daysOfWeek = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
    const today = daysOfWeek[dayOfWeek];
    return today !== 'Sunday';
  }

  /**
   * Navigates to the map view with the specified address.
   * @param address - The address to navigate to on the map.
   */
  onGetDirection(address: string) {
    this.router.navigate(['/map-view'], { queryParams: { address } });
    if (!address) {
      console.error('Address is not available');
      return;
    }
  }

  /**
   * Navigates to the hotel details page for the selected hotel.
   * @param hotel - Selected hotel object.
   */
  navigateToHotelDetails(hotel: UserType) {
    this.hotelService.setSelectedHotel(hotel);
    this.router.navigate(['/hotel-details', hotel.id]);
  }

    /**
   * Truncates the address to a specified word limit.
   * @param address - The address string to truncate.
   * @param wordLimit - The word limit for truncation.
   * @returns Truncated address string.
   */
  truncateAddress(address: string, wordLimit: number): string {
    const words = address.split(' ');
    if (words.length > wordLimit) {
      return words.slice(0, wordLimit).join(' ') + '...';
    }
    return address;
  }

  /** Adds a shaking animation effect on mouse over. */
  onMouseOver() {
    this.isShaking = true;
  }

  /** Removes the shaking animation effect on mouse out.*/
  onMouseOut() {
    this.isShaking = false;
  }

   /**
   * Initializes the auto-swipe interval for images.
   * @param interval - The time interval for auto-swiping.
   */
  startAutoSwipe(interval: number) {
    this.autoSwipeInterval = setInterval(() => {
      this.nextImage();
    }, interval);
  }

    /** Stops the auto-swipe functionality. */
  stopAutoSwipe() {
    if (this.autoSwipeInterval) {
      clearInterval(this.autoSwipeInterval);
      this.autoSwipeInterval = undefined;
    }
  }
}
