import { Component, Input, OnInit } from '@angular/core';
import { RestaurantService } from '../../services/restaurant.service';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-restaurant-list',
  templateUrl: './restaurant-list.component.html',
  styleUrls: ['./restaurant-list.component.css']
})
export class RestaurantListComponent implements OnInit {
  specializationId: any;
  restaurantList: any[] = [];
  isShaking: boolean = false;
  autoSwipeInterval: any;
  currentIndex = 0;
  
  @Input() images: { url: string }[] = [
    { url: 'https://images.unsplash.com/photo-1613946069412-38f7f1ff0b65?ixid=M3wxMzcxOTN8MHwxfHNlYXJjaHw0fHxyZXN0YXVyYW50c3xlbnwwfHx8fDE2ODQ0MDc3Njh8MA&ixlib=rb-4.0.3&fm=jpg&w=3024&h=4032&fit=max' },
    { url: 'https://images.unsplash.com/photo-1613946069412-38f7f1ff0b65?ixid=M3wxMzcxOTN8MHwxfHNlYXJjaHw0fHxyZXN0YXVyYW50c3xlbnwwfHx8fDE2ODQ0MDc3Njh8MA&ixlib=rb-4.0.3&fm=jpg&w=3024&h=4032&fit=max' },
    { url: 'https://images.unsplash.com/photo-1613946069412-38f7f1ff0b65?ixid=M3wxMzcxOTN8MHwxfHNlYXJjaHw0fHxyZXN0YXVyYW50c3xlbnwwfHx8fDE2ODQ0MDc3Njh8MA&ixlib=rb-4.0.3&fm=jpg&w=3024&h=4032&fit=max' }
  ];

  pSize=2;
  currentPage=1;
  
  constructor(
    private restaurantService: RestaurantService,
    private route: ActivatedRoute // Inject ActivatedRoute here
  ) { }

  ngOnInit(): void {
    this.route.paramMap.subscribe((params) => {
      this.specializationId = params.get('specializationId');
      if (this.specializationId) {
        this.getRestaurantSpecialization(parseInt(this.specializationId));
      } else {
        this.getRestaurantData();
      }
    });
    this.startAutoSwipe();
  }


  getRestaurantData(): void {
    this.restaurantService.getRestaurantData().subscribe(
      data => {
        this.restaurantList = data;
        localStorage.setItem('restaurantData', JSON.stringify(this.restaurantList));
        console.log('Restaurant List:', this.restaurantList);
      },
      error => {
        console.error('Error fetching restaurant data:', error);
      }
    );
  }

  getRestaurantSpecialization(specializationId: number): void {
    this.restaurantService.getRestaurantSpecialization(specializationId).subscribe(
      data => {
        this.restaurantList = data.body;
        localStorage.setItem('restaurantList', JSON.stringify(this.restaurantList));

        console.log('Restaurant by specialization:', this.restaurantList);
      },
      error => {
        console.error('Error fetching restaurant by specialization:', error);
      }
    );
  }

  ngOnDestroy(): void {
    this.stopAutoSwipe();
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

  // Method to check if the given day is a weekday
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
