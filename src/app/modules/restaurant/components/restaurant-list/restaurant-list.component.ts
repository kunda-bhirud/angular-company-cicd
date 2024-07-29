import { Component, Input, OnInit, OnDestroy, ViewChild, TemplateRef, ChangeDetectorRef } from '@angular/core';
import { RestaurantService } from '../../services/restaurant.service';
import { ActivatedRoute, Router } from '@angular/router';
import { Subscription } from 'rxjs';
import { MatDialog } from '@angular/material/dialog';

@Component({
  selector: 'app-restaurant-list',
  templateUrl: './restaurant-list.component.html',
  styleUrls: ['./restaurant-list.component.css'],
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
    { url: 'https://images.unsplash.com/photo-1613946069412-38f7f1ff0b65?ixid=M3wxMzcxOTN8MHwxfHNlYXJjaHw0fHxyZXN0YXVyYW50c3xlbnwwfHx8fDE2ODQ0MDc3Njh8MA&ixlib=rb-4.0.3&fm=jpg&w=3024&h=4032&fit=max' },
    { url: 'https://images.unsplash.com/photo-1613946069412-38f7f1ff0b65?ixid=M3wxMzcxOTN8MHwxfHNlYXJjaHw0fHxyZXN0YXVyYW50c3xlbnwwfHx8fDE2ODQ0MDc3Njh8MA&ixlib=rb-4.0.3&fm=jpg&w=3024&h=4032&fit=max' },
    { url: 'https://images.unsplash.com/photo-1613946069412-38f7f1ff0b65?ixid=M3wxMzcxOTN8MHwxfHNlYXJjaHw0fHxyZXN0YXVyYW50c3xlbnwwfHx8fDE2ODQ0MDc3Njh8MA&ixlib=rb-4.0.3&fm=jpg&w=3024&h=4032&fit=max' }
  ];


  currentIndex = 0;
  autoSwipeInterval: any;
  loadedPages: Set<number> = new Set();
salon: any;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private restaurantService: RestaurantService,
    private cdr: ChangeDetectorRef,
    public dialog: MatDialog
  ) {}

  ngOnInit(): void {
    this.routeSubscription = this.route.paramMap.subscribe((params) => {
      this.restaurantId = params.get('specializationId');
      this.currentPage = 1;
      this.restaurantList = [];
      this.loadedPages.clear();
      if (this.restaurantId) {
        this.getSpecialization(parseInt(this.restaurantId));
      } else {
        this.getRestaurant();
      }
    });

    this.autoSwipeInterval = setInterval(() => {
      this.nextImage();
    }, 3000);

    window.addEventListener('scroll', this.scrollHandler.bind(this));
  }

  getRestaurant(): void {
    this.loading = true;
    const cachedData = localStorage.getItem('restaurantList');
    if (cachedData) {
      this.restaurantList = JSON.parse(cachedData);
      this.loading = false;
      this.dataLoaded = true;
      this.loadPage(1);
    } else {
      this.restaurantService.getRestaurantData().subscribe(
        (data) => {
          this.restaurantList = data;
          localStorage.setItem('restaurantList', JSON.stringify(this.restaurantList));
          this.loading = false;
          this.dataLoaded = true;
          this.loadPage(1);
        },
        (error) => {
          console.error('Error fetching restaurant:', error);
          this.errorMessage = 'Error fetching restaurant. Please try again later.';
          this.loading = false;
          this.showErrorDialog(this.errorMessage);
        }
      );
    }
  }

  getSpecialization(specializationId: number): void {
    this.loading = true;
    const cachedSpecializationId = localStorage.getItem('specializationId');
    const cachedData = localStorage.getItem('restaurantList');

    if (cachedSpecializationId && cachedData && parseInt(cachedSpecializationId) === specializationId) {
      this.restaurantList = JSON.parse(cachedData);
      this.loading = false;
      this.dataLoaded = true;
      this.loadPage(1);
    } else {
      this.restaurantService.getRestaurantSpecialization(specializationId).subscribe(
        (data) => {
          this.restaurantList = data.body;
          localStorage.setItem('restaurantList', JSON.stringify(this.restaurantList));
          localStorage.setItem('specializationId', specializationId.toString());
          this.loading = false;
          this.dataLoaded = true;
          this.loadPage(1);
        },
        (error) => {
          console.error('Error fetching restaurant by specialization:', error);
          this.errorMessage = 'Error fetching restaurant by specialization. Please try again later.';
          this.loading = false;
          this.showErrorDialog(this.errorMessage);
        }
      );
    }
  }

  ngOnDestroy(): void {
    if (this.autoSwipeInterval) {
      clearInterval(this.autoSwipeInterval);
    }
    if (this.routeSubscription) {
      this.routeSubscription.unsubscribe();
    }
    window.removeEventListener('scroll', this.scrollHandler.bind(this));
  }

  goToImage(index: number) {
    this.currentIndex = index;
  }

  nextImage() {
    this.currentIndex = (this.currentIndex + 1) % this.images.length;
  }

  prevImage() {
    this.currentIndex = (this.currentIndex - 1 + this.images.length) % this.images.length;
  }

  loadPage(page: number): void {
    if (page <= this.totalPages && !this.loadedPages.has(page)) {
      const startIndex = (page - 1) * this.pageSize;
      const endIndex = Math.min(page * this.pageSize, this.restaurantList.length);
      const pageData = this.restaurantList.slice(startIndex, endIndex);
      
      if (page === 1) {
        this.displayedRestaurantList = pageData;
      } else {
        this.displayedRestaurantList = [...this.displayedRestaurantList, ...pageData];
      }
  
      this.loadedPages.add(page);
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
  
  // navigateToMapView(address: string): void {
  //   if (navigator.geolocation) {
  //     navigator.geolocation.getCurrentPosition(
  //       (position) => {
  //         const latitude = position.coords.latitude;
  //         const longitude = position.coords.longitude;
  //         const googleMapsUrl = `https://www.google.com/maps/dir/?api=1&origin=${latitude},${longitude}&destination=${encodeURIComponent(address)}&travelmode=driving`;
  //         window.open(googleMapsUrl, '_blank');
  //       },
  //       (error) => {
  //         console.error('Error getting current location:', error);
  //         this.errorMessage = 'Error getting current location. Please try again later.';
  //         this.showErrorDialog(this.errorMessage);
  //       }
  //     );
  //   } else {
  //     this.errorMessage = 'Geolocation is not supported by this browser.';
  //     this.showErrorDialog(this.errorMessage);
  //   }
  // }
  // navigateToMapView(address: string): void {
  //   this.router.navigate(['/map-view'], { queryParams: { address } });
  // }
  onGetDirection(address: string): void {
    this.router.navigate(['/map-view'], { queryParams: { address } });
  }

  onMouseOver() {
    this.isShaking = true;
  }

  onMouseOut() {
    this.isShaking = false;
  }
}
