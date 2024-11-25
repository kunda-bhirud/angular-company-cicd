import { Component, Input, OnInit, OnDestroy, ViewChild, TemplateRef, ChangeDetectorRef } from '@angular/core';
import { GoldshopService } from '../../services/goldshop.service'; // Update the service import
import { ActivatedRoute, Router } from '@angular/router';
import { Subscription } from 'rxjs';
import { MatDialog } from '@angular/material/dialog';
import { CommonModule } from '@angular/common';
import { GlodShopApiResponse, GoldshopUserType } from '../../goldshop-interface';

@Component({
  selector: 'app-goldshop-list', // Update the selector
  standalone: true,
  imports: [CommonModule],
  templateUrl: './goldshop-list.component.html', // Update the template URL
  styleUrls: ['./goldshop-list.component.css'], // Update the style URL
})
export class GoldshopListComponent implements OnInit, OnDestroy {
  goldshopList: GoldshopUserType[] = [];
  displayedGoldshopList: GoldshopUserType[] = [];
  goldshopId: string | undefined = undefined; // Correct type
  isShaking: boolean = false;
  loading: boolean = true;
  dataLoaded: boolean = false;
  private routeSubscription!: Subscription;
  currentPage = 1;
  pageSize = 10;
  totalPages = 2;
  @ViewChild('errorDialog') errorDialog!: TemplateRef<string>;
  errorMessage: string = "";
  @Input() images: { url: string }[] = [
    { url: 'https://s3.amazonaws.com/s3hardwareinfo/image1.jpg' },
    { url: 'https://s3.amazonaws.com/s3hardwareinfo/image2.jpg' },
    { url: 'https://s3.amazonaws.com/s3hardwareinfo/image.jpg' },
  ];
  currentIndex = 0;
  autoSwipeInterval: number | undefined;
  loadedPages: Set<number> = new Set();
  goToImage: any;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private goldshopService: GoldshopService,
    private cdr: ChangeDetectorRef,
    public dialog: MatDialog
  ) {}

  /**
   * Initializes the component, sets up route parameters, and starts auto-swiping images.
   */
  ngOnInit(): void {
    this.routeSubscription = this.route.paramMap.subscribe((params) => {
      this.goldshopId = params.get('specialization_id') || undefined;
      this.currentPage = 1;
      this.goldshopList = [];
      this.loadedPages.clear();

      if (this.goldshopId) {
        this.getGoldshopCategory(parseInt(this.goldshopId)); // Convert string to number
      }
    });

    this.autoSwipeInterval = setInterval(() => {
      this.nextImage();
    }, 3000);

    window.addEventListener('scroll', this.scrollHandler.bind(this)); // Add scroll listener
  }

  /**
   * Cleans up subscriptions and event listeners when the component is destroyed.
   */
  ngOnDestroy(): void {
    if (this.autoSwipeInterval) {
      clearInterval(this.autoSwipeInterval);
    }
    if (this.routeSubscription) {
      this.routeSubscription.unsubscribe();
    }
    window.removeEventListener('scroll', this.scrollHandler.bind(this)); // Remove scroll listener
  }

  /**
   * Switches to the next image in the carousel.
   */
  nextImage(): void {
    if (this.images && this.images.length > 0) {
      this.currentIndex = (this.currentIndex + 1) % this.images.length;
    }
  }

  /**
   * Handles infinite scroll by loading the next page of items when reaching the bottom of the page.
   */
  scrollHandler(): void {
    if (
      window.innerHeight + window.scrollY >= document.body.offsetHeight &&
      this.currentPage < this.totalPages
    ) {
      this.currentPage++;
      this.loadPage(this.currentPage);
    }
  }

  /**
   * Fetches the list of gold shops based on the selected category ID.
   * @param categoryId - The ID of the selected category.
   */
  getGoldshopCategory(categoryId: number): void {
    this.loading = true;
    const cachedCategoryId = localStorage.getItem('categoryId');
    const cachedData = localStorage.getItem('goldshopList');

    if (cachedCategoryId && cachedData && parseInt(cachedCategoryId) === categoryId) {
      this.goldshopList = JSON.parse(cachedData) as GoldshopUserType[];
      this.loading = false;
      this.dataLoaded = true;
      this.loadPage(1);
    } else {
      this.goldshopService.getGoldshopsBySpecialization(categoryId).subscribe(
        (data: GlodShopApiResponse) => {
          if (data && data.body && data.body.length > 0) {
            this.goldshopList = data.body;
            localStorage.setItem('goldshopList', JSON.stringify(this.goldshopList));
            localStorage.setItem('categoryId', categoryId.toString());
            this.loading = false;
            this.dataLoaded = true;
            this.loadPage(1);
          } else {
            this.errorMessage = 'No goldshops found for the selected category.';
            this.loading = false;
            this.showErrorDialog(this.errorMessage);
          }
        },
        (error) => {
          console.error('Error fetching goldshop services by category:', error);
          this.errorMessage =
            'Error fetching goldshop services by category. Please try again later.';
          this.loading = false;
          this.showErrorDialog(this.errorMessage);
        }
      );
    }
  }

  /**
   * Loads a specific page of data, appending it to the displayed list.
   * @param page - The page number to load.
   */
  loadPage(page: number): void {
    if (page <= this.totalPages && !this.loadedPages.has(page)) {
      const startIndex = (page - 1) * this.pageSize;
      const endIndex = Math.min(page * this.pageSize, this.goldshopList.length);
      const pageData = this.goldshopList.slice(startIndex, endIndex);

      if (page === 1) {
        this.displayedGoldshopList = pageData;
      } else {
        this.displayedGoldshopList = [...this.displayedGoldshopList, ...pageData];
      }

      this.loadedPages.add(page);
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
   * Opens a dialog displaying an error message.
   * @param errorMessage - The message to display in the error dialog.
   */
  showErrorDialog(errorMessage: string): void {
    this.dialog.open(this.errorDialog, {
      data: { message: errorMessage },
    });
  }

  /**
   * Closes any open dialogs.
   */
  closeErrorDialog(): void {
    this.dialog.closeAll();
  }

  /**
   * Checks if today is a weekday.
   * @param day - The day of the week to check.
   * @returns `true` if today is a weekday; otherwise, `false`.
   */
  isWeekday(day: string): boolean {
    const date = new Date();
    const dayOfWeek = date.getDay();
    const daysOfWeek = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
    const today = daysOfWeek[dayOfWeek];
    return today !== 'Sunday';
  }

  /**
   * Navigates to the map view with the provided address as a query parameter.
   * @param address - The address to navigate to on the map.
   */
  onGetDirection(address: string): void {
    this.router.navigate(['/map-view'], { queryParams: { address } });
  }

  /**
   * Triggers a "shake" animation on mouse over.
   */
  onMouseOver(): void {
    this.isShaking = true;
  }

  /**
   * Stops the "shake" animation on mouse out.
   */
  onMouseOut(): void {
    this.isShaking = false;
  }

  /**
   * Navigates to the goldshop details page for the selected goldshop.
   * @param goldshop - The goldshop to view details for.
   */
  navigateToGoldshopDetails(goldshop: GoldshopUserType): void {
    this.goldshopService.setSelectedGoldshop(goldshop); // Set the selected goldshop in the service
    this.router.navigate(['/goldshop-details']); // Navigate to the goldshop details page
    this.loading = true;
  }
}
