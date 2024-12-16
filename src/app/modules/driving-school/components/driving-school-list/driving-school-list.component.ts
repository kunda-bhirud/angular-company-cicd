import { Component, Input, OnInit, OnDestroy, ViewChild, TemplateRef } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { from, Subscription } from 'rxjs';
import { MatDialog } from '@angular/material/dialog';
import { CommonModule } from '@angular/common';

import { PaintApiResponse, PaintUserType } from '../../driving-interface';
import { DrivingSchooolService } from '../../services/driving-schoool.service';

@Component({
  selector: 'app-driving-school-list',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './driving-school-list.component.html',
  styleUrl: './driving-school-list.component.css'
})
export class DrivingSchoolListComponent {
  paintList: PaintUserType[] = [];
  displayedPaintList: PaintUserType[] = [];
  paintId: string | null = null;
  isShaking: boolean = false;
  loading: boolean = true;
  dataLoaded: boolean = false;
  private routeSubscription!: Subscription;
  currentPage = 1;
  pageSize = 10;
  totalPages = 2;

  @ViewChild('errorDialog') errorDialog!: TemplateRef<string>;
  errorMessage: string = '';

  @Input() images: { url: string }[] = [
    { url: 'https://s3.amazonaws.com/s3hardwareinfo/image2.jpg' },
    { url: 'https://s3.amazonaws.com/s3hardwareinfo/image2.jpg' },
    { url: 'https://s3.amazonaws.com/s3hardwareinfo/image2.jpg' }
  ];
  currentIndex = 0;
  autoSwipeInterval: number = 0;
  loadedPages: Set<number> = new Set();

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private paintService: DrivingSchooolService,
    public dialog: MatDialog
  ) { }
 
  PaintList() : void{
    this.getPaintCategory;
  }
  ngOnInit() {
    this.routeSubscription = this.route.paramMap.subscribe((params) => {
      this.paintId = params.get('specialization_id');
      this.currentPage = 1;
      this.paintList = [];
      this.loadedPages.clear();
      if (this.paintId) {
        this.getPaintCategory(parseInt(this.paintId));
      }
    });
    this.autoSwipeInterval = setInterval(() => {
      this.nextImage();
    }, 3000);
  }

  /**
 * Fetches paint category data and handles caching.
 * @param categoryId - The ID of the category to fetch data for.
 */
  getPaintCategory(categoryId: number) {
    this.loading = true;
    const cachedCategoryId = localStorage.getItem('categoryId');
    const cachedData = localStorage.getItem('paintList');
    if (cachedCategoryId && cachedData && parseInt(cachedCategoryId) === categoryId) {
      console.log('Using cached data:', cachedData);
      this.paintList = JSON.parse(cachedData);
      this.loading = false;
      this.dataLoaded = true;
      this.loadPage(1);
    } else {
      this.paintService.getPaintBySpecialization(categoryId).subscribe(
        (data: PaintApiResponse) => {
          console.log('Fetched data from API:', data);

          // Assuming the correct property is 'body'
          if (data && data.body && data.body.length > 0) {
            this.paintList = data.body;  // Use 'body' instead of 'paint'
            this.displayedPaintList = this.paintList.slice(0, this.pageSize);  // Initialize displayed list with first page data

            // Cache the data
            localStorage.setItem('paintList', JSON.stringify(this.paintList));
            localStorage.setItem('categoryId', categoryId.toString());
            this.loading = false;
            this.dataLoaded = true;
            this.loadPage(1);
          } else {
            // Handle case where no data is returned
            this.errorMessage = 'No traders found for the selected category.';
            this.loading = false;
            this.showErrorDialog(this.errorMessage);
          }
        },
        (error: string) => {
          console.error('Error fetching electrical services by category:', error);
          this.errorMessage = 'Error fetching electrical services by category. Please try again later.';
          this.loading = false;
          this.showErrorDialog(this.errorMessage);
        }
      );
    }
  }

  /** Cleans up resources and subscriptions on component destruction */
  ngOnDestroy() {
    if (this.autoSwipeInterval) {
      clearInterval(this.autoSwipeInterval);
    }
    if (this.routeSubscription) {
      this.routeSubscription.unsubscribe();
    }
    window.removeEventListener('scroll', this.scrollHandler.bind(this));
  }

  /**
 * Navigates to the selected image in the carousel.
 * @param index - Index of the image to display.
 */
  goToImage(index: number) {
    this.currentIndex = index;
  }

  nextImage() {
    this.currentIndex = (this.currentIndex + 1) % this.images.length;
  }

  prevImage() {
    this.currentIndex = (this.currentIndex - 1 + this.images.length) % this.images.length;
  }


  /**
 * Loads a specified page of data for display.
 * @param page - Page number to load.
 */
  loadPage(page: number) {
    if (page <= this.totalPages && !this.loadedPages.has(page)) {
      const startIndex = (page - 1) * this.pageSize;
      const endIndex = Math.min(page * this.pageSize, this.paintList.length);
      const pageData = this.paintList.slice(startIndex, endIndex);

      if (page === 1) {
        this.displayedPaintList = pageData;
      } else {
        this.displayedPaintList = [...this.displayedPaintList, ...pageData];
      }

      this.loadedPages.add(page);
    }
  }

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

  openWhatsAppChat(whatsappNumber: string) {
    const whatsappUrl = `https://wa.me/${whatsappNumber}`;
    window.open(whatsappUrl, '_blank');
  }

  makePhoneCall(contactNumber: string) {
    const phoneUrl = `tel:${contactNumber}`;
    window.location.href = phoneUrl;
  }

  navigateToAddress(address: string): void {
    // Implement navigation logic here, e.g., Google Maps
    console.log(`Navigating to: ${address}`);
  }

  

  showErrorDialog(errorMessage: string) {
    this.dialog.open(this.errorDialog, {
      data: { message: errorMessage },
    });
  }

  closeErrorDialog() {
    this.dialog.closeAll();
  }

  isWeekday(day: string): boolean {
    const weekdays = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
    return weekdays.includes(day);
  }


  /**
   * Navigates to the map view with a specified address.
   * @param address - The address to navigate to on the map.
   */
  onGetDirection(address: string   ) {
    this.router.navigate(['/map-view'], { queryParams: { address } });
  }

  onMouseOver() {
    this.isShaking = true;
  }

  onMouseOut() {
    this.isShaking = false;
  }

  /**
 * Navigates to the paint details page with the selected paint item.
 * @param paint - The selected paint item.
 */
  navigateToPaintDetails(paint: PaintUserType) {
    this.paintService.setSelectedPaint(paint);
    this.router.navigate(['/driving-school-details']);
    this.loading = true;
  }

}




