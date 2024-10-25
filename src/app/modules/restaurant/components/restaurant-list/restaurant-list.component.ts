import { Component, Input, OnInit, OnDestroy, ViewChild, TemplateRef, ChangeDetectorRef } from '@angular/core';
import { RestaurantService } from '../../services/restaurant.service';
import { ActivatedRoute, Router } from '@angular/router';
import { Subscription } from 'rxjs';
import { MatDialog } from '@angular/material/dialog';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-restaurant-list',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './restaurant-list.component.html',
  styleUrl: './restaurant-list.component.css'
})
export class RestaurantListComponent implements OnInit, OnDestroy {
  restaurantList: any[] = [];
  displayedRestaurantList: any[] = [];
  restaurantId: any;
  isShaking: boolean = false;
  loading: boolean = true;
  dataLoaded: boolean = false;

  private routeSubscription!: Subscription;
  currentPage = 1;
  pageSize = 10; // Number of items to load per page
  totalPages = 3; // Total number of pages based on data length
  @ViewChild('errorDialog') errorDialog!: TemplateRef<any>;
  errorMessage: string = '';
  @Input() images: { url: string }[] = [
    { url: 'https://dwgyu36up6iuz.cloudfront.net/heru80fdn/image/upload/c_fill,d_placeholder_architecturaldigest.png,fl_progressive,g_face,h_1080,q_80,w_1920/v1511988618/architecturaldigest_Most-Beautiful-Public-High-Schools-in-America.jpg?mbid=social_retweet' },
    { url: 'https://dwgyu36up6iuz.cloudfront.net/heru80fdn/image/upload/c_fill,d_placeholder_architecturaldigest.png,fl_progressive,g_face,h_1080,q_80,w_1920/v1511988618/architecturaldigest_Most-Beautiful-Public-High-Schools-in-America.jpg?mbid=social_retweet' },
    { url: 'https://dwgyu36up6iuz.cloudfront.net/heru80fdn/image/upload/c_fill,d_placeholder_architecturaldigest.png,fl_progressive,g_face,h_1080,q_80,w_1920/v1511988618/architecturaldigest_Most-Beautiful-Public-High-Schools-in-America.jpg?mbid=social_retweet' }
  ];
  currentIndex = 0;
  autoScrollInterval: any;
  loadedPages: Set<number> = new Set();
  specializationId: number = 1;
  
  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private restaurantService: RestaurantService,
    private cdr: ChangeDetectorRef,
    public dialog: MatDialog
  ) {}
  
  ngOnInit(): void {
    this.loading = true; // Show the spinner initially
    const subSpecializationId = 0; // You can change this to the appropriate value as needed
    this.loadRestaurantInfo(1, subSpecializationId);
    this.startAutoScroll();
  }

  loadRestaurantInfo(specializationId: number, subSpecializationId: number): void {
    const cachedRestaurant = localStorage.getItem('restaurantInfo');
    if (cachedRestaurant) {
      // If data is available in local storage, use it and hide the spinner
      this.restaurantList = JSON.parse(cachedRestaurant);
      this.displayedRestaurantList = this.restaurantList.slice(0, this.pageSize);
      this.loading = false; // Stop the spinner since the data is already available
      this.dataLoaded = true;
    } else {
      // If no data in local storage, fetch from the server
      this.restaurantService.getRestaurantInfo(specializationId, subSpecializationId).subscribe(
        (response: any) => {
          console.log('Restaurant Information:', response);
          this.restaurantList = response.body || response;
          this.displayedRestaurantList = this.restaurantList.slice(0, this.pageSize);
          localStorage.setItem('restaurantInfo', JSON.stringify(this.restaurantList));
          this.loading = false; // Stop the spinner after data is fetched
          this.dataLoaded = true;
        },
        (error) => {
          console.error('Error fetching restaurant information:', error);
          this.errorMessage = 'Error loading restaurant data';
          this.loading = false; // Stop the spinner in case of error
          this.showErrorDialog(this.errorMessage); // Show error dialog
        }
      );
    }
  }

  ngOnDestroy(): void {
    this.clearAutoScroll();
  }
  
  startAutoScroll(): void {
    this.autoScrollInterval = setInterval(() => {
      this.nextImage();
    }, 3000); // Change image every 3 seconds
  }

  clearAutoScroll(): void {
    if (this.autoScrollInterval) {
      clearInterval(this.autoScrollInterval);
    }
  }

  goToImage(index: number) {
    this.clearAutoScroll(); // Clear interval to prevent interference
    this.currentIndex = index;
    this.startAutoScroll(); // Restart interval after manual change
  }

  nextImage() {
    this.currentIndex = (this.currentIndex + 1) % this.images.length;
  }

  prevImage() {
    this.currentIndex = (this.currentIndex - 1 + this.images.length) % this.images.length;
  }

  loadPage(page: number): void {
    if (page <= this.totalPages && !this.loadedPages.has(page)) {
      this.loading = true; // Show spinner when new page is loading
      const startIndex = (page - 1) * this.pageSize;
      const endIndex = Math.min(page * this.pageSize, this.restaurantList.length);
      const pageData = this.restaurantList.slice(startIndex, endIndex);
  
      if (page === 1) {
        this.displayedRestaurantList = pageData;
      } else {
        this.displayedRestaurantList = [...this.displayedRestaurantList, ...pageData];
      }
  
      this.loadedPages.add(page);
      this.loading = false; // Stop spinner when page load is complete
    }
  }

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

  openWhatsAppChat(whatsappNumber: string): void {
    const whatsappUrl = `https://wa.me/${whatsappNumber}`;
    window.open(whatsappUrl, '_blank');
  }

  makePhoneCall(contactNumber: string): void {
    const phoneUrl = `tel:${contactNumber}`;
    window.location.href = phoneUrl;
  }

  showErrorDialog(errorMessage: string): void {
    this.dialog.open(this.errorDialog, {
      data: { message: errorMessage },
    });
  }

  closeErrorDialog(): void {
    this.dialog.closeAll();
  }

  isWeekday(day: string): boolean {
    const date = new Date();
    const dayOfWeek = date.getDay();
    const daysOfWeek = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
    const today = daysOfWeek[dayOfWeek];
    return today !== 'Sunday';
  }

  onGetDirection(address: string): void {
    this.router.navigate(['/map-view'], { queryParams: { address } });
  }

  onMouseOver() {
    this.isShaking = true;
  }

  onMouseOut() {
    this.isShaking = false;
  }

  navigateToRestaurantDetails(restaurant: any): void {
    this.restaurantService.setSelectedRestaurant(restaurant); // Set the selected restaurant in the service
    this.router.navigate(['/restaurant-details']); // Navigate to the restaurant details page
  }

  truncateAddress(address: string, wordLimit: number): string {
    const words = address.split(' ');
    if (words.length > wordLimit) {
      return words.slice(0, wordLimit).join(' ') + '...';
    }
    return address;
  }
}
