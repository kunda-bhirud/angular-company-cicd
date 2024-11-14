import { Component, OnInit, OnDestroy, ViewChild, TemplateRef, HostListener } from '@angular/core';
import { RestaurantService } from '../../services/restaurant.service';
import { Router } from '@angular/router';
import { MatDialog } from '@angular/material/dialog';
import { CommonModule } from '@angular/common';

import { UserType, ApiResponse } from '../../restaurant-interface';

@Component({
  selector: 'app-restaurant-list',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './restaurant-list.component.html',
  styleUrls: ['./restaurant-list.component.css']
})
export class RestaurantListComponent implements OnInit, OnDestroy {
  restaurantList: ReadonlyArray<UserType> = [];
  displayedRestaurantList: UserType[] = []; // Dynamically loaded for paging
  loading: boolean = true;
  errorMessage: string = '';
  currentIndex = 0;
  currentPage = 1;
  pageSize = 10;
  totalPages = 3;
  autoScrollInterval: number | undefined;
  loadedPages: ReadonlySet<number> = new Set();

  @ViewChild('errorDialog') errorDialog!: TemplateRef<string>;

  constructor(
    private restaurantService: RestaurantService,
    private router: Router,
    public dialog: MatDialog
  ) {}

    /**
   * Lifecycle hook for component destruction. Clears any active intervals.
   */
  ngOnDestroy(): void {
    if (this.autoScrollInterval) {
      clearInterval(this.autoScrollInterval);
    }
  }

   /**
   * Lifecycle hook for component initialization.
   */
  ngOnInit(): void {
    this.loadRestaurants(1, 0);
    this.startAutoScroll();
  }

   /**
   * Loads restaurants based on provided specialization and sub-specialization IDs.
   * @param specializationId - The ID of the specialization.
   * @param subSpecializationId - The ID of the sub-specialization.
   */
  loadRestaurants(specializationId: number, subSpecializationId: number): void {
    const cachedRestaurant = localStorage.getItem('restaurantInfo');
    if (cachedRestaurant) {
      this.processRestaurantData(Object.freeze(JSON.parse(cachedRestaurant)) as ReadonlyArray<UserType>);
    } else {
      this.restaurantService.getRestaurantInfo(specializationId, subSpecializationId).subscribe({
        next: (response) => this.processRestaurantData(Object.freeze(response.body || response) as ReadonlyArray<UserType>),
        error: (error) => this.handleError(error)
      });
    }
  }

    /**
   * Processes restaurant data and updates the displayed list.
   * @param data - Array of restaurant data to process.
   */
  processRestaurantData(data: ReadonlyArray<UserType>): void {
    this.restaurantList = data;
    this.displayedRestaurantList = [...this.restaurantList.slice(0, this.pageSize)]; // Immutable pattern: copy
    this.loading = false;
    localStorage.setItem('restaurantInfo', JSON.stringify(this.restaurantList));
  }

   /**
   * Handles errors by showing an error dialog.
   * @param error - Error message to display.
   */
  handleError(error: string): void {
    this.errorMessage = 'Error loading restaurant data';
    this.loading = false;
    this.showErrorDialog(this.errorMessage);
  }

    /**
   * Opens the error dialog with a specified message.
   * @param message - Message to display in the dialog.
   */
  showErrorDialog(message: string): void {
    this.dialog.open(this.errorDialog, { data: { message } });
  }

  /** Closes all open error dialogs */
  closeErrorDialog(): void {
    this.dialog.closeAll();
  }

  /** Event listener for scroll events. Loads the next page if near the bottom of the page */
  @HostListener('window:scroll', ['$event'])
  onScroll(): void {
    const bottom = window.innerHeight + window.scrollY >= document.body.offsetHeight - 100;
    if (bottom && !this.loading && this.currentPage < this.totalPages) {
      this.currentPage++;
      this.loadPage(this.currentPage);
    }
  }

  /** Starts auto-scrolling the restaurant images at a fixed interval. */
  startAutoScroll(): void {
    this.autoScrollInterval = setInterval(() => this.nextImage(), 3000);
  }

  /** Clears the auto-scrolling interval if active. */
  clearAutoScroll(): void {
    if (this.autoScrollInterval) clearInterval(this.autoScrollInterval);
  }

    /**
   * Navigates to a specific image by index, pausing and restarting the auto-scroll.
   * @param index - The index of the image to navigate to.
   */
  goToImage(index: number): void {
    this.clearAutoScroll();
    this.currentIndex = index;
    this.startAutoScroll();
  }

  /** Advances to the next image in the list. */
  nextImage(): void {
    this.currentIndex = (this.currentIndex + 1) % 3;
  }

/**
   * Loads a specific page of restaurant data.
   * @param page - The page number to load.
   */  
  loadPage(page: number): void {
    if (page <= this.totalPages && !this.loadedPages.has(page)) {
      this.loadedPages = new Set(this.loadedPages).add(page); // Immutable set update
      const startIndex = (page - 1) * this.pageSize;
      this.displayedRestaurantList = [
        ...this.displayedRestaurantList,
        ...this.restaurantList.slice(startIndex, startIndex + this.pageSize)
      ]; // Immutable pattern: spread operator
    }
  }

   /**
   * Navigates to the restaurant details page for the selected restaurant.
   * @param restaurant - The selected restaurant data.
   */
  navigateToRestaurantDetails(restaurant: UserType): void {
    this.restaurantService.setSelectedRestaurant(Object.freeze(restaurant)); // Freeze to enforce immutability
    this.router.navigate(['/restaurant-details']);
  }

    /**
   * Determines if a given day is a weekday.
   * @param day - The day to check.
   * @returns True if the day is a weekday, otherwise false.
   */
  isWeekday(day: string): boolean {
    const weekends = Object.freeze(['Saturday', 'Sunday']); // Freeze the array
    return !weekends.includes(day);
  }

    /**
   * Truncates an address to a specified word limit.
   * @param address - The address to truncate.
   * @param wordLimit - The maximum number of words.
   * @returns The truncated address.
   */
  truncateAddress(address: string, wordLimit: number): string {
    const words = address.split(' ');
    return words.length > wordLimit ? words.slice(0, wordLimit).join(' ') + '...' : address;
  }

    /**
   * Opens a WhatsApp chat with the specified number.
   * @param whatsappNumber - The WhatsApp number to contact.
   */
  openWhatsAppChat(whatsappNumber: string): void {
    window.open(`https://wa.me/${whatsappNumber}`, '_blank');
  }

  /**
   * Initiates a phone call to the specified contact number.
   * @param contactNumber - The contact number to call.
   */
  makePhoneCall(contactNumber: string): void {
    window.open(`tel:${contactNumber}`, '_self');
  }

    /**
   * Opens Google Maps to get directions to a specified address.
   * @param address - The address to navigate to.
   */
  onGetDirection(address: string): void {
    window.open(`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(address)}`, '_blank');
  }
}
