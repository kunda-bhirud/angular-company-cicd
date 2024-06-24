import { Component, OnInit, Input } from '@angular/core';
import { SalonService } from '../../services/salon.service';
import { ActivatedRoute } from '@angular/router';
import { Subscription } from 'rxjs';

@Component({
  selector: 'app-salon-list',
  templateUrl: './salon-list.component.html',
  styleUrls: ['./salon-list.component.css']
})
export class SalonListComponent implements OnInit {
  specializationId: any;
  salonList: any[] = []; // Initialize as an array
  loading: boolean = true; // Use this flag for showing spinner
  dataLoaded: boolean = false; // Flag to track if data is loaded for current specialization
  errorMessage: string | null = null; // For displaying error messages
  private routeSubscription!: Subscription;

  isShaking: boolean = false;

  @Input() images: { url: string }[] = [
    { url: 'https://img.freepik.com/free-photo/woman-combing-drying-beard-client_23-2147737034.jpg?size=626&ext=jpg' },
    { url: 'https://img.freepik.com/free-photo/woman-combing-drying-beard-client_23-2147737034.jpg?size=626&ext=jpg' },
    { url: 'https://img.freepik.com/free-photo/woman-combing-drying-beard-client_23-2147737034.jpg?size=626&ext=jpg' }
  ];
  autoSwipeInterval: any;
  currentIndex = 0;

  pSize = 4;
  currentPage = 1;

  constructor(private route: ActivatedRoute, private salonService: SalonService) { }

  ngOnInit(): void {
    this.routeSubscription = this.route.paramMap.subscribe((params) => {
      this.specializationId = params.get('specializationId');
      if (this.specializationId) {
        this.getSpecialization(parseInt(this.specializationId));
      } else {
        this.getSalons();
      }
    });

    this.autoSwipeInterval = setInterval(() => {
      this.nextImage();
    }, 3000);
  }

  getSalons(): void {
    const cachedData = localStorage.getItem('salonList');
    if (cachedData) {
      this.salonList = JSON.parse(cachedData);
      this.loading = false;
      this.dataLoaded = true;
    } else {
      this.salonService.getSalon().subscribe(
        (data) => {
          this.salonList = data;
          localStorage.setItem('salonList', JSON.stringify(this.salonList));
          this.loading = false;
          this.dataLoaded = true;
        },
        (error) => {
          console.error('Error fetching salon:', error);
          this.errorMessage = 'Error fetching salon. Please try again later.';
          this.loading = false;
        }
      );
    }
  }

  getSpecialization(specializationId: number): void {
    const cachedData = localStorage.getItem('salonList');
    if (cachedData) {
      this.salonList = JSON.parse(cachedData);
      this.loading = false;
      this.dataLoaded = true;
    } else {
      this.salonService.getSalonSpecialization(specializationId).subscribe(
        (data) => {
          this.salonList = data.body;
          localStorage.setItem('salonList', JSON.stringify(this.salonList));
          this.loading = false;
          this.dataLoaded = true;
        },
        (error) => {
          console.error('Error fetching salon by specialization:', error);
          this.errorMessage = 'Error fetching salon by specialization. Please try again later.';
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
    this.stopAutoSwipe(); // Stop auto-swipe when user interacts manually
  }

  nextImage() {
    this.currentIndex = (this.currentIndex + 1) % this.images.length;
  }

  prevImage() {
    this.currentIndex = (this.currentIndex - 1 + this.images.length) % this.images.length;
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
    const daysOfWeek = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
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
