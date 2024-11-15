import { Component, Input, OnInit, OnDestroy, ViewChild, TemplateRef, ChangeDetectorRef } from '@angular/core';
import { HotelService } from '../../services/hotel.service';
import { ActivatedRoute, Router } from '@angular/router';
import { Subscription } from 'rxjs';
import { MatDialog } from '@angular/material/dialog';

import { UserType, ApiResponse } from '../../hotel-interface';

@Component({
  selector: 'app-hotel-list',
  templateUrl: './hotel-list.component.html',
  styleUrls: ['./hotel-list.component.css']
})

export class HotelListComponent implements OnInit, OnDestroy {
  hotelList: UserType[] = [];
  displayedHotelList: UserType[] = [];
  currentPage = 1;
  pageSize = 10;
  totalPages = 3;
  currentIndex = 0;
  loading = true;
  errorMessage = '';
  private routeSubscription!: Subscription;
  private autoScrollInterval: number | undefined;
  loadedPages: Set<number> = new Set();

  @ViewChild('errorDialog') errorDialog!: TemplateRef<string>;
  specializationId: number = 1; // Assign a default value or use route parameter

  /**
   * Constructor to inject dependencies
   * @param route - Activated route for accessing route parameters
   * @param router - Router to navigate between pages
   * @param hotelService - Service to handle hotel-related data
   * @param cdr - ChangeDetectorRef to manually trigger change detection
   * @param dialog - MatDialog to handle dialog interactions
   */
  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private hotelService: HotelService,
    private cdr: ChangeDetectorRef,
    public dialog: MatDialog
  ) {}


  /** Angular lifecycle hook that runs on component initialization */
  ngOnInit(): void {
    this.loadHotelInfo();
    this.startAutoScroll();
  }

  /**
   * Navigate to hotel details page for a specific hotel
   * @param hotel - Hotel object of type UserType
   */
  navigateToHotelDetails(hotel: UserType): void {
    this.router.navigate(['/hotel-details', hotel.id]);
  }

   /**
   * Truncates the address to a specified word limit
   * @param address - Full address string
   * @param wordLimit - Number of words to truncate to
   * @returns Truncated address string with ellipsis if it exceeds word limit
   */
  truncateAddress(address: string, wordLimit: number): string {
    const words = address.split(' ');
    return words.length > wordLimit ? words.slice(0, wordLimit).join(' ') + '...' : address;
  }

  /** Load hotel data from cache or server based on availability */
  loadHotelInfo(): void {
    const cachedHotel = localStorage.getItem('hotelInfo');
    if (cachedHotel) {
      this.hotelList = JSON.parse(cachedHotel);
      this.displayedHotelList = this.hotelList.slice(0, this.pageSize);
      this.loading = false;
    } else {
      this.hotelService.getHotelInfo(this.specializationId).subscribe(
        (response: ApiResponse) => {
          this.hotelList = response.body || response;
          this.displayedHotelList = this.hotelList.slice(0, this.pageSize);
          localStorage.setItem('hotelInfo', JSON.stringify(this.hotelList));
          this.loading = false;
        },
        (error) => {
          this.errorMessage = 'Error loading hotel data';
          this.loading = false;
          this.showErrorDialog(this.errorMessage);
        }
      );
    }
  }

   /** Angular lifecycle hook that runs on component destruction */
  ngOnDestroy(): void {
    this.clearAutoScroll();
  }

   /** Starts automatic image scrolling with a set interval */
  startAutoScroll(): void {
    this.autoScrollInterval = setInterval(() => {
      this.nextImage();
    }, 3000);
  }

   /** Clears the auto-scroll interval when not needed */
  clearAutoScroll(): void {
    if (this.autoScrollInterval) {
      clearInterval(this.autoScrollInterval);
    }
  }

    /**
   * Navigates to a specific image index and restarts auto-scroll
   * @param index - Index of the image to scroll to
   */
  goToImage(index: number): void {
    this.clearAutoScroll();
    this.currentIndex = index;
    this.startAutoScroll();
  }

  /** Moves to the next image in the displayed hotel list */
  nextImage(): void {
    this.currentIndex = (this.currentIndex + 1) % this.displayedHotelList.length;
  }

   /**
   * Loads the specified page of hotel data if not already loaded
   * @param page - Page number to load
   */
  loadPage(page: number): void {
    if (page <= this.totalPages && !this.loadedPages.has(page)) {
      const startIndex = (page - 1) * this.pageSize;
      const endIndex = Math.min(page * this.pageSize, this.hotelList.length);
      this.displayedHotelList = [...this.displayedHotelList, ...this.hotelList.slice(startIndex, endIndex)];
      this.loadedPages.add(page);
    }
  }

   /**
   * Opens WhatsApp chat with the specified WhatsApp number
   * @param whatsappNumber - Contact number for WhatsApp chat
   */
  openWhatsAppChat(whatsappNumber: string): void {
    const whatsappUrl = `https://wa.me/${whatsappNumber}`;
    window.open(whatsappUrl, '_blank');
  }

    /**
   * Initiates a phone call to the specified contact number
   * @param contactNumber - Phone number to call
   */
  makePhoneCall(contactNumber: string): void {
    window.location.href = `tel:${contactNumber}`;
  }

   /**
   * Opens an error dialog with the specified error message
   * @param errorMessage - Error message to display in the dialog
   */
  showErrorDialog(errorMessage: string): void {
    this.dialog.open(this.errorDialog, { data: { message: errorMessage } });
  }

   /** Closes all open dialogs */
  closeErrorDialog(): void {
    this.dialog.closeAll();
  }

    /**
   * Checks if a given day is a weekday
   * @param day - Day of the week as a string
   * @returns True if the day is a weekday, otherwise false
   */
  isWeekday(day: string): boolean {
    const daysOfWeek = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
    const today = daysOfWeek[new Date().getDay()];
    return today !== day;
  }

   /**
   * Navigates to map view with specified address for directions
   * @param address - Address to navigate to on map
   */
  onGetDirection(address: string): void {
    this.router.navigate(['/map-view'], { queryParams: { address } });
  }
}
