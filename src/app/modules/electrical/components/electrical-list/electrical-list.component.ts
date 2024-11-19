import { Component, Input, OnInit, OnDestroy, ViewChild, TemplateRef } from '@angular/core';
import { ElectricalService } from '../../services/electrical.service'; // Update the service import
import { ActivatedRoute, Router } from '@angular/router';
import { Subscription } from 'rxjs';
import { MatDialog } from '@angular/material/dialog';
import { CommonModule } from '@angular/common';
import { ElectricalApiResponse, ElectricalUserType } from '../../electrical-interface';

/**
 * Component to display a paginated list of electrical services with carousel and error handling.
 */
@Component({
  selector: 'app-electrical-list', // Update the selector
  standalone: true,
  imports: [CommonModule],
  templateUrl: './electrical-list.component.html', // Update the template URL
  styleUrls: ['./electrical-list.component.css'], // Update the style URL
})
export class ElectricalListComponent implements OnInit, OnDestroy {
  /** List of electrical services fetched from API or cache */
  electricalList: ReadonlyArray<ElectricalUserType> = [];  

  /** Array to store the currently displayed electrical items */
  displayedElectricalList: ReadonlyArray<ElectricalUserType> = []; 

  /** ID for the selected electrical category */
  electricalId: any; 

  /** Flag to control shake animation on mouse over */
  isShaking: boolean = false;

  /** Loading state for data fetching */
  loading: boolean = true;

  /** Flag to indicate if data has been loaded */
  dataLoaded: boolean = false;

  /** Subscription to observe route parameter changes */
  private routeSubscription!: Subscription; 

  /** Current page number for pagination */
  currentPage = 1;

  /** Number of items per page */
  pageSize = 10;

  /** Total number of pages based on data length */
  totalPages = 2;

  /** Reference to error dialog template */
  @ViewChild('errorDialog') errorDialog!: TemplateRef<ElectricalApiResponse>;

  /** Error message displayed in case of data fetching issues */
  errorMessage: string = ""; 

  /** Default images array for the carousel */
  @Input() images: { url: string }[] = [
    { url: 'https://s3.amazonaws.com/s3hardwareinfo/image1.jpg' },
    { url: 'https://s3.amazonaws.com/s3hardwareinfo/image2.jpg' },
    { url: 'https://s3.amazonaws.com/s3hardwareinfo/image.jpg' }
  ];

  /** Current index for the carousel */
  currentIndex = 0;

  /** Interval for auto-swiping carousel images */
  autoSwipeInterval: number | undefined;

  /** Set to track loaded pages for pagination */
  loadedPages: Set<number> = new Set();

  /** List of weekdays (assuming Sunday is a weekend) */
  private weekdays = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'];

  constructor(
    private route: ActivatedRoute, // Used to access route parameters
    private router: Router, // Used for navigation
    private electricalService: ElectricalService, // Service to fetch electrical data
    public dialog: MatDialog // Dialog service for displaying error messages
  ) {}

  /**
   * Initialize component, subscribe to route parameters, and start carousel auto-swipe.
   */
  ngOnInit(): void {
    this.routeSubscription = this.route.paramMap.subscribe((params) => {
      this.electricalId = params.get('specialization_id');
      this.currentPage = 1;
      this.electricalList = [];
      this.loadedPages.clear();
      if (this.electricalId) {
        this.getElectricalCategory(parseInt(this.electricalId));
      } 
    });
    
    this.autoSwipeInterval = setInterval(() => {
      this.nextImage();
    }, 3000);
  }

  /**
   * Fetch electrical services by category, either from cache or via API call.
   * @param categoryId - The ID of the category to fetch services for.
   */
  getElectricalCategory(categoryId: number): void {
    this.loading = true;
    const cachedCategoryId = localStorage.getItem('categoryId');
    const cachedData = localStorage.getItem('electricalList');
    
    if (cachedCategoryId && cachedData && parseInt(cachedCategoryId) === categoryId) {
      this.electricalList = JSON.parse(cachedData);
      this.loading = false;
      this.dataLoaded = true;
      this.loadPage(1);
    } else {
      this.electricalService.getElectricalBySpecialization(categoryId).subscribe(
        (data: ElectricalApiResponse) => {
          this.electricalList = data.body as ReadonlyArray<ElectricalUserType>; 
          localStorage.setItem('electricalList', JSON.stringify(this.electricalList));
          localStorage.setItem('categoryId', categoryId.toString());
          this.loading = false;
          this.dataLoaded = true;
          this.loadPage(1);
        },
        (error: ElectricalApiResponse) => {
          console.error('Error fetching electrical services by category:', error);
          this.errorMessage = 'Error fetching electrical services by category. Please try again later.';
          this.loading = false;
          this.showErrorDialog(this.errorMessage);
        }
      );
    }
  }

  /**
   * Lifecycle hook to clear resources on component destruction.
   */
  ngOnDestroy(): void {
    if (this.autoSwipeInterval) {
      clearInterval(this.autoSwipeInterval);
    }
    if (this.routeSubscription) {
      this.routeSubscription.unsubscribe();
    }
    window.removeEventListener('scroll', this.scrollHandler.bind(this));
  }

  /**
   * Manually navigate to the specified carousel image index.
   * @param index - The index to navigate to.
   */
  goToImage(index: number) {
    this.currentIndex = index;
  }

  /**
   * Navigate to the next carousel image.
   */
  nextImage() {
    this.currentIndex = (this.currentIndex + 1) % this.images.length;
  }

  /**
   * Navigate to the previous carousel image.
   */
  prevImage() {
    this.currentIndex = (this.currentIndex - 1 + this.images.length) % this.images.length;
  }

  /**
   * Load a specific page of data for pagination.
   * @param page - The page number to load.
   */
  loadPage(page: number): void {
    if (page <= this.totalPages && !this.loadedPages.has(page)) {
      const startIndex = (page - 1) * this.pageSize;
      const endIndex = Math.min(page * this.pageSize, this.electricalList.length);
      const pageData = this.electricalList.slice(startIndex, endIndex);
      
      if (page === 1) {
        this.displayedElectricalList = pageData;
      } else {
        this.displayedElectricalList = [...this.displayedElectricalList, ...pageData];
      }
  
      this.loadedPages.add(page);
    }
  }

  /**
   * Handle scroll events for loading additional data.
   */
  scrollHandler(): void {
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
   * Opens a WhatsApp chat window with the given number.
   * @param number - The phone number to initiate chat with.
   */
  openWhatsAppChat(number?: number): void {
    if (number) {
      window.open(`https://wa.me/${number}`, '_blank');
    } else {
      console.warn('WhatsApp number is not available.');
    }
  }

  /**
   * Makes a phone call to the given number.
   * @param number - The phone number to call.
   */
  makePhoneCall(number: number): void {
    if (number) {
      window.open(`tel:${number}`, '_self');
    } else {
      console.warn('Contact number is not available.');
    }
  }

  /**
   * Show the error dialog with a specified message.
   * @param errorMessage - The error message to display in the dialog.
   */
  showErrorDialog(errorMessage: string): void {
    this.dialog.open(this.errorDialog, {
      data: { message: errorMessage },
    });
  }

  /**
   * Close all opened error dialogs.
   */
  closeErrorDialog(): void {
    this.dialog.closeAll();
  }

  /**
   * Check if the given day is a weekday.
   * @param day - The day to check (e.g., "Monday", "Tuesday").
   * @returns True if it's a weekday; false if it's "Saturday" or "Sunday".
   */
  isWeekday(day: string): boolean {
    return this.weekdays.includes(day);
  }

  /**
   * Navigate to a map view with the given address.
   * @param address - The address to display on the map.
   */
  onGetDirection(address: string): void {
    this.router.navigate(['/map-view'], { queryParams: { address } });
  }

  /**
   * Trigger shake animation on mouse over.
   */
  onMouseOver() {
    this.isShaking = true;
  }

  /**
   * Stop shake animation on mouse out.
   */
  onMouseOut() {
    this.isShaking = false;
  }
  
 // Navigate to the electrical details page and set the selected electrical
  navigateToElectricalDetails(electrical: ElectricalUserType): void {
    this.electricalService.setSelectedElectrical(electrical); // Set the selected trader in the service
    this.router.navigate(['/electrical-details']); // Navigate to the trader details page
  }
}
