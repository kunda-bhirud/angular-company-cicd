import { Component, Input, OnInit, OnDestroy, ViewChild, TemplateRef, ChangeDetectorRef } from '@angular/core';
import { CourierServicesService } from '../../services/courier-service.service';
import { ActivatedRoute, Router } from '@angular/router';
import { Subscription } from 'rxjs';
import { MatDialog } from '@angular/material/dialog';
import { CommonModule } from '@angular/common';
import { ApiResponse, UserType } from '../../courier-service-interface';

@Component({
  selector: 'app-carservices-list',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './courier-service-list.component.html',
  styleUrl: './courier-service-list.component.css'
})
export class CourierServiceListComponent implements OnInit, OnDestroy {

  /** List of courier services */
  courierservicesList: UserType[] = [];  

  /** Currently displayed list of courier services for pagination */
  displayedCarservicesList: UserType[] = [];  

  /** Courier service ID to keep track of the selected service */
  courierservicesId: UserType[] = [];  

  /** State variables for animations and loading indicators */
  isShaking: boolean = false;
  loading: boolean = true;
  dataLoaded: boolean = false;

  /** Subscription object to manage route changes */
  private routeSubscription!: Subscription;

  /** Pagination variables */
  currentPage = 1;
  pageSize = 10;
  totalPages = 3;

  /** Reference to error dialog template */
  @ViewChild('errorDialog') errorDialog!: TemplateRef<ApiResponse>;

  /** Error message string */
  errorMessage: string = '';

  /** Image carousel data */
  @Input() images: { url: string }[] = [
    { url: 'https://example.com/image1.jpg' },
    { url: 'https://example.com/image2.jpg' },
    { url: 'https://example.com/image3.jpg' }
  ];

  /** Current index of image carousel */
  currentIndex = 0;

  /** Interval ID for auto-scroll in the carousel */
  autoScrollInterval: number | undefined;

  /** Set of loaded pages to track which pages have been displayed */
  loadedPages: Set<number> = new Set();

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private CourierServicesService: CourierServicesService,
    private cdr: ChangeDetectorRef,
    public dialog: MatDialog
  ) {}

  /**
   * Initialization hook
   * Starts loading courier services data and sets up auto-scroll for the image carousel.
   */
  ngOnInit(): void {
    this.loading = true;
    const subSpecializationId = 0;
    this.loadCarservicesInfo(1, subSpecializationId);
    this.startAutoScroll();
  }

  /**
   * Loads courier services information from cache or server.
   * @param specializationId - ID of the specialization.
   * @param subSpecializationId - ID of the sub-specialization.
   */
  loadCarservicesInfo(specializationId: number, subSpecializationId: number): void {
    const cachedCarservices = localStorage.getItem('carservicesInfo');
    if (cachedCarservices) {
      this.courierservicesList = JSON.parse(cachedCarservices);
      this.displayedCarservicesList = this.courierservicesList.slice(0, this.pageSize);
      this.loading = false;
      this.dataLoaded = true;
    } else {
      this.CourierServicesService.getCourierServicesInfo(specializationId, subSpecializationId).subscribe(
        (response: ApiResponse) => {
          console.log('Courierservices Information:', response);
          this.courierservicesList = response.body || response;
          this.displayedCarservicesList = this.courierservicesList.slice(0, this.pageSize);
          localStorage.setItem('CourierservicesInfo', JSON.stringify(this.courierservicesList));
          this.loading = false;
          this.dataLoaded = true;
        },
        (error: ApiResponse) => {
          console.error('Error fetching carservices information:', error);
          this.errorMessage = 'Error loading carservices data';
          this.loading = false;
          this.showErrorDialog(this.errorMessage);
        }
      );
    }
  }

  /**
   * Lifecycle hook for cleanup.
   * Clears the auto-scroll interval for the carousel.
   */
  ngOnDestroy(): void {
    this.clearAutoScroll();
  }

  /**
   * Starts auto-scrolling for the image carousel.
   */
  startAutoScroll(): void {
    this.autoScrollInterval = setInterval(() => {
      this.nextImage();
    }, 3000); // Change image every 3 seconds
  }

  /**
   * Clears the auto-scroll interval.
   */
  clearAutoScroll(): void {
    if (this.autoScrollInterval) {
      clearInterval(this.autoScrollInterval);
    }
  }

  /**
   * Navigates to a specific image in the carousel.
   * @param index - Index of the image to navigate to.
   */
  goToImage(index: number): void {
    this.clearAutoScroll();
    this.currentIndex = index;
    this.startAutoScroll();
  }


  /**
   * Advances to the next image in the carousel.
   */
  nextImage(): void {
    this.currentIndex = (this.currentIndex + 1) % this.images.length;
  }

  /**
   * Moves to the previous image in the carousel.
   */
  prevImage(): void {
    this.currentIndex = (this.currentIndex - 1 + this.images.length) % this.images.length;
  }

  /**
   * Loads a specific page in the list of courier services.
   * @param page - Page number to load.
   */
  loadPage(page: number): void {
    if (page <= this.totalPages && !this.loadedPages.has(page)) {
      this.loading = true;
      const startIndex = (page - 1) * this.pageSize;
      const endIndex = Math.min(page * this.pageSize, this.courierservicesList.length);
      const pageData = this.courierservicesList.slice(startIndex, endIndex);

      this.displayedCarservicesList = page === 1 ? pageData : [...this.displayedCarservicesList, ...pageData];
      this.loadedPages.add(page);
      this.loading = false;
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
   * Shows an error dialog with the provided error message.
   * @param errorMessage - The error message to display.
   */
  showErrorDialog(errorMessage: string): void {
    this.dialog.open(this.errorDialog, {
      data: { message: errorMessage },
    });
  }

  /**
   * Closes any open error dialogs.
   */
  closeErrorDialog(): void {
    this.dialog.closeAll();
  }

  /**
   * Checks if the given day is a weekday.
   * @param day - The name of the day.
   * @returns True if the day is a weekday, false otherwise.
   */
  isWeekday(day: string): boolean {
    const date = new Date();
    const dayOfWeek = date.getDay();
    const daysOfWeek = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
    const today = daysOfWeek[dayOfWeek];
    return today !== 'Sunday';
  }

  /**
   * Navigates to the map view with the given address.
   * @param address - The address for navigation.
   */
  onGetDirection(address: string): void {
    this.router.navigate(['/map-view'], { queryParams: { address } });
  }

  /**
   * Triggers a shake animation on mouse hover.
   */
  onMouseOver(): void {
    this.isShaking = true;
  }

  /**
   * Stops the shake animation on mouse leave.
   */
  onMouseOut(): void {
    this.isShaking = false;
  }

  /**
   * Navigates to the details page of the selected courier service.
   * @param courierservices - The selected courier service object.
   */
  navigateToCarservicesDetails(courierservices: UserType): void {
    this.CourierServicesService.setSelectedCourierServices(courierservices);
    this.router.navigate(['/courierService-details']);
  }

  /**
   * Truncates the given address to the specified word limit.
   * @param address - The address to truncate.
   * @param wordLimit - The maximum number of words allowed.
   * @returns The truncated address.
   */
  truncateAddress(address: string, wordLimit: number): string {
    const words = address.split(' ');
    return words.length > wordLimit ? words.slice(0, wordLimit).join(' ') + '...' : address;
  }
}
