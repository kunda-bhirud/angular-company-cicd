import { Component, Input, OnInit, OnDestroy, ViewChild, TemplateRef, ChangeDetectorRef } from '@angular/core';
import { StudioService } from '../../services/studio.service'; // Service for fetching studio data
import { ActivatedRoute, Router } from '@angular/router';
import { Subscription } from 'rxjs';
import { MatDialog } from '@angular/material/dialog';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-studio-list', // Component selector
  standalone: true,
  imports: [CommonModule],
  templateUrl: './studio-list.component.html', // Path to component's template
  styleUrls: ['./studio-list.component.css'], // Path to component's CSS
})

export class StudioListComponent implements OnInit, OnDestroy {
  studioList: any[] = []; // Array to hold all studio items
  displayedStudioList: any[] = []; // Array to hold currently displayed studio items
  studioId: any; // ID of the selected studio category
  isShaking: boolean = false; // Flag for animation effect
  loading: boolean = true; // Loading state
  dataLoaded: boolean = false; // Indicates if data is successfully loaded
  private routeSubscription!: Subscription; // Subscription for route changes
  currentPage = 1; // Current page number for pagination
  pageSize = 10; // Number of items per page
  totalPages = 3; // Total number of pages based on data length
  @ViewChild('errorDialog') errorDialog!: TemplateRef<any>; // Reference to the error dialog template
  errorMessage: string = ''; // Error message to display
  @Input() images: { url: string }[] = [
    { url: 'https://img.freepik.com/premium-photo/studio-image1.jpg' },
    { url: 'https://img.freepik.com/premium-photo/studio-image2.jpg' },
    { url: 'https://img.freepik.com/premium-photo/studio-image3.jpg' }
  ]; // Array of image URLs for image carousel
  currentIndex = 0; // Index of the current image in the carousel
  autoSwipeInterval: any; // Interval for auto-swiping images
  loadedPages: Set<number> = new Set(); // Set to keep track of loaded pages

  constructor(
    private route: ActivatedRoute, // Activated route to get route parameters
    private router: Router, // Router to navigate to other pages
    private studioService: StudioService, // Studio service for fetching data
    private cdr: ChangeDetectorRef, // Change detector to trigger UI updates
    public dialog: MatDialog // Material dialog for displaying dialogs
  ) {}

  ngOnInit(): void {
    // Subscribe to route changes and fetch studio data accordingly
    this.routeSubscription = this.route.paramMap.subscribe((params) => {
      this.studioId = params.get('specialization_id'); // Get the studio ID from the route parameter
      this.currentPage = 1; // Reset to first page
      this.studioList = []; // Clear the current studio list
      this.loadedPages.clear(); // Clear the set of loaded pages

      if (this.studioId) {
        this.getStudioCategory(parseInt(this.studioId)); // Fetch the studio data
      }
    });

    // Start auto-swiping images every 3 seconds
    this.autoSwipeInterval = setInterval(() => {
      this.nextImage();
    }, 3000);

    // Add scroll event listener for infinite scrolling
    window.addEventListener('scroll', this.scrollHandler.bind(this));
  }

  getStudioCategory(categoryId: number): void {
    // Load studio data based on category
    this.loading = true;
    const cachedCategoryId = localStorage.getItem('categoryId'); // Get cached category ID
    const cachedData = localStorage.getItem('studioList'); // Get cached studio list data

    if (cachedCategoryId && cachedData && parseInt(cachedCategoryId) === categoryId) {
      // If data is cached, use it
      this.studioList = JSON.parse(cachedData);
      this.loading = false;
      this.dataLoaded = true;
      this.loadPage(1); // Load the first page of data
    } else {
      // Fetch data from the service if not cached
      this.studioService.getStudioBySpecialization(categoryId).subscribe(
        (data: any) => {
          if (data && Array.isArray(data.body)) {
            this.studioList = data.body;
            localStorage.setItem('studioList', JSON.stringify(this.studioList)); // Cache the data
            localStorage.setItem('categoryId', categoryId.toString()); // Cache the category ID
            this.loadPage(1); // Load the first page of data
          } else {
            this.studioList = []; // Ensure it's an array if invalid data
            this.errorMessage = 'Invalid data received';
          }
        },
        (error: any) => {
          // Handle errors during data fetch
          console.error('Error fetching studio services:', error);
          this.errorMessage = 'Error fetching studio services. Please try again later.';
          this.studioList = []; // Clear the studio list in case of error
        }
      );
    }
  }

  ngOnDestroy(): void {
    // Cleanup when the component is destroyed
    if (this.autoSwipeInterval) {
      clearInterval(this.autoSwipeInterval); // Stop the image auto-swiping
    }
    if (this.routeSubscription) {
      this.routeSubscription.unsubscribe(); // Unsubscribe from route changes
    }
    window.removeEventListener('scroll', this.scrollHandler.bind(this)); // Remove scroll event listener
  }

  goToImage(index: number) {
    // Set the current image index
    this.currentIndex = index;
  }

  nextImage() {
    // Move to the next image in the carousel
    this.currentIndex = (this.currentIndex + 1) % this.images.length;
  }

  prevImage() {
    // Move to the previous image in the carousel
    this.currentIndex = (this.currentIndex - 1 + this.images.length) % this.images.length;
  }

  loadPage(page: number): void {
    // Load data for the specified page
    if (page <= this.totalPages && !this.loadedPages.has(page)) {
      const startIndex = (page - 1) * this.pageSize;
      const endIndex = Math.min(page * this.pageSize, this.studioList.length);
      const pageData = this.studioList.slice(startIndex, endIndex);

      if (page === 1) {
        this.displayedStudioList = pageData; // If it's the first page, replace the displayed data
      } else {
        this.displayedStudioList = [...this.displayedStudioList, ...pageData]; // Append additional data
      }

      this.loadedPages.add(page); // Mark the page as loaded
    }
  }

  scrollHandler(): void {
    // Handle infinite scrolling
    const scrollThreshold = 100;
    const scrollPosition = window.pageYOffset + window.innerHeight;
    const documentHeight = document.documentElement.scrollHeight;

    if (scrollPosition + scrollThreshold >= documentHeight && !this.loading && this.currentPage < this.totalPages) {
      // Load the next page if scroll threshold is reached
      this.currentPage++;
      this.loading = true;
      this.loadPage(this.currentPage);

      setTimeout(() => {
        this.loading = false; // Simulate data loading delay
      }, 1000);
    }
  }

  openWhatsAppChat(whatsappNumber: string): void {
    // Open a WhatsApp chat with the specified number
    const whatsappUrl = `https://wa.me/${whatsappNumber}`;
    window.open(whatsappUrl, '_blank');
  }

  makePhoneCall(contactNumber: string): void {
    // Initiate a phone call to the specified number
    const phoneUrl = `tel:${contactNumber}`;
    window.location.href = phoneUrl;
  }

  showErrorDialog(errorMessage: string): void {
    // Show an error dialog with the specified message
    this.dialog.open(this.errorDialog, {
      data: { message: errorMessage },
    });
  }

  closeErrorDialog(): void {
    // Close any open error dialogs
    this.dialog.closeAll();
  }

  isWeekday(day: string): boolean {
    // Check if the current day is a weekday
    const date = new Date();
    const dayOfWeek = date.getDay();
    const daysOfWeek = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
    const today = daysOfWeek[dayOfWeek];
    return today !== 'Sunday';
  }

  onGetDirection(address: string): void {
    // Navigate to the map view with the specified address
    this.router.navigate(['/map-view'], { queryParams: { address } });
  }

  onMouseOver() {
    // Trigger the shaking animation on mouse over
    this.isShaking = true;
  }

  onMouseOut() {
    // Stop the shaking animation on mouse out
    this.isShaking = false;
  }

  navigateToStudioDetails(id: number): void {
    // Navigate to the studio details page for the specified studio
    this.router.navigate(['/studio-details', id]);
  }
}
