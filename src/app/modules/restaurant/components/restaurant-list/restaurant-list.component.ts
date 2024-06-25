import { Component, Input, OnInit, OnDestroy } from '@angular/core';
import { RestaurantService } from '../../services/restaurant.service';
import { ActivatedRoute, NavigationStart, NavigationEnd, Router } from '@angular/router';
import { filter } from 'rxjs/operators';
import { Subscription } from 'rxjs';

@Component({
  selector: 'app-restaurant-list',
  templateUrl: './restaurant-list.component.html',
  styleUrls: ['./restaurant-list.component.css']
})
export class RestaurantListComponent implements OnInit, OnDestroy {
  specializationId: any;
  isShaking: boolean = false;
  autoSwipeInterval: any;
  currentIndex = 0;
  loading: boolean = true; // Use this flag for showing spinner

  restaurantList: any;
  restaurantId: any;
  dataLoaded: boolean = false; // Flag to track if data is loaded for current specialization
  errorMessage: string | null = null; // For displaying error messages
  private routeSubscription!: Subscription;

  @Input() images: { url: string }[] = [
    { url: 'https://images.unsplash.com/photo-1613946069412-38f7f1ff0b65?ixid=M3wxMzcxOTN8MHwxfHNlYXJjaHw0fHxyZXN0YXVyYW50c3xlbnwwfHx8fDE2ODQ0MDc3Njh8MA&ixlib=rb-4.0.3&fm=jpg&w=3024&h=4032&fit=max' },
    { url: 'https://images.unsplash.com/photo-1613946069412-38f7f1ff0b65?ixid=M3wxMzcxOTN8MHwxfHNlYXJjaHw0fHxyZXN0YXVyYW50c3xlbnwwfHx8fDE2ODQ0MDc3Njh8MA&ixlib=rb-4.0.3&fm=jpg&w=3024&h=4032&fit=max' },
    { url: 'https://images.unsplash.com/photo-1613946069412-38f7f1ff0b65?ixid=M3wxMzcxOTN8MHwxfHNlYXJjaHw0fHxyZXN0YXVyYW50c3xlbnwwfHx8fDE2ODQ0MDc3Njh8MA&ixlib=rb-4.0.3&fm=jpg&w=3024&h=4032&fit=max' }
  ];

  pSize = 2;
  currentPage = 1;

  constructor(
    private restaurantService: RestaurantService,
    private route: ActivatedRoute,
    private router: Router
  ) { }
  
  ngOnInit(): void {
    this.routeSubscription = this.route.paramMap.subscribe((params) => {
      this.restaurantId = params.get('specializationId');
      if (this.restaurantId) {
        this.getRestaurantSpecialization(parseInt(this.restaurantId));
      } else {
        this.getRestaurant();
      }
    });

    this.autoSwipeInterval = setInterval(() => {
      this.nextImage();
    }, 3000);
  }

  getRestaurant(): void {
    const cachedData = localStorage.getItem('restaurantList');
    if (cachedData) {
      this.restaurantList = JSON.parse(cachedData);
      this.loading = false;
      this.dataLoaded = true;
    } else {
      this.restaurantService.getRestaurantData().subscribe(
        (data) => {
          this.restaurantList = data;
          localStorage.setItem('restaurantList', JSON.stringify(this.restaurantList));
          this.loading = false;
          this.dataLoaded = true;
        },
        (error) => {
          console.error('Error fetching restaurant:', error);
          this.errorMessage = 'Error fetching restaurant. Please try again later.';
          this.loading = false;
        }
      );
    }
  }

  getRestaurantSpecialization(specializationId: number): void {
    // Retrieve cached data from local storage
    const cachedSpecializationId = localStorage.getItem('specializationId');
    const cachedData = localStorage.getItem('restaurantList');
    // console.log('cachedata', cachedData);
    
    // Check if the cached data is valid and corresponds to the requested specializationId
    if (cachedSpecializationId && cachedData && parseInt(cachedSpecializationId) === specializationId) {
        // If valid cached data exists, use it
        this.restaurantList = JSON.parse(cachedData);
        this.loading = false;
        this.dataLoaded = true;
    } else {
        // If no valid cached data, fetch from server
        this.restaurantService.getRestaurantSpecialization(specializationId).subscribe(
            (data) => {
                // Update the component state with the fetched data
                this.restaurantList = data.body;
                // Cache the fetched data in local storage
                localStorage.setItem('restaurantList', JSON.stringify(this.restaurantList));
                localStorage.setItem('specializationId', specializationId.toString());
                this.loading = false;
                this.dataLoaded = true;
            },
            (error) => {
                // Handle any errors that occur during the API call
                console.error('Error fetching doctors by specialization:', error);
                this.errorMessage = 'Error fetching doctors by specialization. Please try again later.';
                this.loading = false;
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
  }


  startAutoSwipe(): void {
    this.autoSwipeInterval = setInterval(() => {
      this.nextImage();
    }, 3000);
  }

  stopAutoSwipe(): void {
    clearInterval(this.autoSwipeInterval);
  }

  goToImage(index: number) {
    this.currentIndex = index;
    this.stopAutoSwipe();
  }

  nextImage() {
    this.currentIndex = (this.currentIndex + 1) % this.images.length;
  }

  prevImage() {
    this.currentIndex =
      (this.currentIndex - 1 + this.images.length) % this.images.length;
  }

  scrollHandler(event: any) {
    const scrollPosition = event.target.scrollLeft;
    const carouselWidth = event.target.clientWidth;
    const scrollPercentage = (scrollPosition / carouselWidth) * 100;

    if (scrollPercentage >= 30) {
      this.nextImage();
      event.target.scrollLeft = 0;
    }
  }

  isWeekday(day: string): boolean {
    const date = new Date();
    const dayOfWeek = date.getDay(); // 0 (Sunday) to 6 (Saturday)
    const daysOfWeek = [
      'Sunday',
      'Monday',
      'Tuesday',
      'Wednesday',
      'Thursday',
      'Friday',
      'Saturday',
    ];
    const today = daysOfWeek[dayOfWeek];
    return today !== 'Sunday';
  }

  openWhatsAppChat(whatsappNumber: string): void {
    if (whatsappNumber) {
      const cleanedNumber = whatsappNumber.replace(/\D/g, '');
      window.open(`https://wa.me/${cleanedNumber}`);
      this.isShaking = true; // Start shaking animation
      setTimeout(() => {
        this.isShaking = false; // Stop shaking after 1 second
      }, 1000);
    } else {
      console.error('WhatsApp number is not provided.');
    }
  }

  makePhoneCall(phoneNumber: string): void {
    if (phoneNumber) {
      window.open('tel:' + phoneNumber);
    } else {
      console.error('Phone number is not provided.');
    }
  }
}
