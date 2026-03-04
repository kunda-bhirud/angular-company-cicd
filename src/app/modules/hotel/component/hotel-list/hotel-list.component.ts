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
  isShaking = false;
  loading = true;
  dataLoaded = false;
  private routeSubscription!: Subscription;
  currentPage = 1;
  pageSize = 10;
  totalPages = 3;
  @ViewChild('errorDialog') errorDialog!: TemplateRef<string>;
  errorMessage = '';
  @Input() images: { url: string }[] = [
    { url: 'https://dwgyu36up6iuz.cloudfront.net/heru80fdn/image/upload/c_fill,d_placeholder_architecturaldigest.png,fl_progressive,g_face,h_1080,q_80,w_1920/v1511988618/architecturaldigest_Most-Beautiful-Public-High-Schools-in-America.jpg?mbid=social_retweet' },
    { url: 'https://dwgyu36up6iuz.cloudfront.net/heru80fdn/image/upload/c_fill,d_placeholder_architecturaldigest.png,fl_progressive,g_face,h_1080,q_80,w_1920/v1511988618/architecturaldigest_Most-Beautiful-Public-High-Schools-in-America.jpg?mbid=social_retweet' },
    { url: 'https://dwgyu36up6iuz.cloudfront.net/heru80fdn/image/upload/c_fill,d_placeholder_architecturaldigest.png,fl_progressive,g_face,h_1080,q_80,w_1920/v1511988618/architecturaldigest_Most-Beautiful-Public-High-Schools-in-America.jpg?mbid=social_retweet' }
  ];
  imageIndexMap: { [key: number]: number } = {};
 autoSwipeIntervals: { [key: number]: any } = {};
  loadedPages = new Set<number>();
  specializationId = 1;
  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private hotelService: HotelService, 
    private cdr: ChangeDetectorRef,
    public dialog: MatDialog
  ) {}
  fallbackImages: string[] = [
  'assets/hotel1.jpg',
  'assets/hotel2.jpg',
  'assets/hotel3.jpg'
];

  /** Initializes the component and loads initial hotel data. */
ngOnInit(): void {
  this.route.params.subscribe(params => {
    const specializationId = +params['specializationId'];  // ✅ MATCHED NAME
    console.log('Route ID:', specializationId);

    if (!isNaN(specializationId)) {
      this.loadHotelInfo(specializationId);
    } else {
      console.error('Invalid specializationId');
    }
  });
}
  /**
   * Loads hotel information from the server or local storage.
   * @param specializationId - The ID of the specialization to filter the hotels.
   */
 loadHotelInfo(specializationId: number) {
  this.loading = true;

  // Use specialization-specific cache key
  const cacheKey = `hotelInfo_${specializationId}`;
  const cachedHotel = localStorage.getItem(cacheKey);

  if (cachedHotel) {
    console.log('Loaded from cache');

    this.hotelList = JSON.parse(cachedHotel);
    this.displayedHotelList = this.hotelList.slice(0, this.pageSize);

    this.loading = false;
    this.dataLoaded = true;
    return;
  }

  // Fetch from API if no cache
  this.hotelService.getHotelInfo(specializationId).subscribe(
    (response: any) => {
      console.log('API Response:', response);

      // Validate response
      if (response && response.statusCode === 200 && response.body?.length > 0) {
        this.hotelList = response.body;
        this.displayedHotelList = this.hotelList.slice(0, this.pageSize);

        // Save to cache
        localStorage.setItem(cacheKey, JSON.stringify(this.hotelList));
      } else {
        this.hotelList = [];
        this.displayedHotelList = [];
        this.showErrorDialog('No hotels found');
      }

      this.loading = false;
      this.dataLoaded = true;
    },
    (error) => {
      console.error('API Error:', error);
      this.hotelList = [];
      this.displayedHotelList = [];
      this.loading = false;
      this.showErrorDialog('Error loading hotel data');
    }
  );
}
  /** Cleans up resources on component destruction. */
 ngOnDestroy() {

  // Clear all running intervals
  Object.keys(this.autoSwipeIntervals).forEach(key => {
    clearInterval(this.autoSwipeIntervals[+key]);
  });

  if (this.routeSubscription) {
    this.routeSubscription.unsubscribe();
  }

  window.removeEventListener('scroll', this.scrollHandler.bind(this));
}
ngAfterViewInit() {
  setTimeout(() => {
    this.displayedHotelList.forEach((_, i) => {
      this.startAutoSwipe(i, 3000);
    });
  }, 500);
}
onImageClick(event: MouseEvent, hotelIndex: number) {
  const target = event.target as HTMLElement;
  const width = target.clientWidth;
  const clickX = event.offsetX;

  if (clickX < width / 2) {
    this.prevImage(hotelIndex);
  } else {
    this.nextImage(hotelIndex);
  }

  event.stopPropagation();
}
  /** Additional methods simplified with the void return type removed **/
goToImage(hotelIndex: number, imageIndex: number) {
  this.imageIndexMap[hotelIndex] = imageIndex;
  this.cdr.detectChanges();
}

onImageError(event: any, index: number) {
  event.target.src = this.fallbackImages[index];
}
  /** Displays the next image in the carousel. */
nextImage(hotelIndex: number) {
  const current = this.imageIndexMap[hotelIndex] ?? 0;
  const next = (current + 1) % 3;

  this.imageIndexMap[hotelIndex] = next;

  // Force Angular to refresh the view
  this.cdr.detectChanges();
}

prevImage(hotelIndex: number) {
  const current = this.imageIndexMap[hotelIndex] ?? 0;
  const prev = (current - 1 + 3) % 3;

  this.imageIndexMap[hotelIndex] = prev;
  this.cdr.detectChanges();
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
      return;
    }
  }
  /**
   * Navigates to the hotel details page for the selected hotel.
   * @param hotel - Selected hotel object.
   */
navigateToHotelDetails(hotel: UserType) {
  this.hotelService.setSelectedHotel(Object.freeze(hotel));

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
startAutoSwipe(hotelIndex: number, interval: number) {

  // Prevent duplicate intervals
  if (this.autoSwipeIntervals[hotelIndex]) {
    return;
  }

  this.autoSwipeIntervals[hotelIndex] = setInterval(() => {
    this.nextImage(hotelIndex);
  }, interval);
}

    /** Stops the auto-swipe functionality. */
  stopAutoSwipe(hotelIndex: number) {
  if (this.autoSwipeIntervals[hotelIndex]) {
    clearInterval(this.autoSwipeIntervals[hotelIndex]);
    delete this.autoSwipeIntervals[hotelIndex];
  }
}
}
