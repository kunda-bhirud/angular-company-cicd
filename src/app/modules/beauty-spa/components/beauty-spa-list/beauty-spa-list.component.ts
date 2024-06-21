
import { Component, OnInit ,Input} from '@angular/core';
import { BeautySpaService } from '../../services/beauty-spa.service';
import { ActivatedRoute } from '@angular/router';
import { Observable, Subscription } from 'rxjs';
@Component({
  selector: 'app-beauty-spa-list',
  templateUrl: './beauty-spa-list.component.html',
  styleUrls: ['./beauty-spa-list.component.css']
})
export class BeautySpaListComponent implements OnInit {
  specializationId: any;


  isShaking: boolean = false;

  beautySpaList: any;
  beautySpaId: any;
  dataLoaded: boolean = false; // Flag to track if data is loaded for current specialization
  errorMessage: string | null = null; // For displaying error messages
  private routeSubscription!: Subscription;

  @Input() images: { url: string }[] = [
    { url: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRY0N-xFW4v8QF0zJVqer0Nm8qGLSdPNUwthQ&s' },
    { url: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRY0N-xFW4v8QF0zJVqer0Nm8qGLSdPNUwthQ&s' },
    { url: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRY0N-xFW4v8QF0zJVqer0Nm8qGLSdPNUwthQ&s' }
  ];
  autoSwipeInterval: any;
  currentIndex = 0;

  pSize=4;
  currentPage=1;
  loading: boolean = true;

  // isLoading: boolean = false;
  constructor(private route: ActivatedRoute, 
    private beautySpaService: BeautySpaService) { }

    ngOnInit(): void {
      this.routeSubscription = this.route.paramMap.subscribe((params) => {
        this.beautySpaId = params.get('specializationId');
        if (this.beautySpaId) {
          this.getBeautySpaSpecialization(parseInt(this.beautySpaId));
        } else {
          this.getBeautySpa();
        }
      });
  
      this.autoSwipeInterval = setInterval(() => {
        this.nextImage();
      }, 3000);
    }
  
    getBeautySpa(): void {
      const cachedData = localStorage.getItem('beautySpaList');
      if (cachedData) {
        this.beautySpaList = JSON.parse(cachedData);
        this.loading = false;
        this.dataLoaded = true;
      } else {
        this.beautySpaService. getBeautySpaData().subscribe(
          (data) => {
            this.beautySpaList = data;
            localStorage.setItem('beautySpaList', JSON.stringify(this.beautySpaList));
            this.loading = false;
            this.dataLoaded = true;
          },
          (error) => {
            console.error('Error fetching beautySpa:', error);
            this.errorMessage = 'Error fetching beautySpa. Please try again later.';
            this.loading = false;
          }
        );
      }
    }
  
    getBeautySpaSpecialization(specializationId: number): void {
      // Retrieve cached data from local storage
      const cachedSpecializationId = localStorage.getItem('specializationId');
      const cachedData = localStorage.getItem('beautySpaList');
      console.log('cachedata', cachedData);
      
      // Check if the cached data is valid and corresponds to the requested specializationId
      if (cachedSpecializationId && cachedData && parseInt(cachedSpecializationId) === specializationId) {
          // If valid cached data exists, use it
          this.beautySpaList = JSON.parse(cachedData);
          this.loading = false;
          this.dataLoaded = true;
      } else {
          // If no valid cached data, fetch from server
          this.beautySpaService. getBeautyspaSpecialization(specializationId).subscribe(
              (data) => {
                  // Update the component state with the fetched data
                  this.beautySpaList = data.body;
                  // Cache the fetched data in local storage
                  localStorage.setItem('beautySpa', JSON.stringify(this.beautySpaList));
                  localStorage.setItem('specializationId', specializationId.toString());
                  this.loading = false;
                  this.dataLoaded = true;
              },
              (error) => {
                  // Handle any errors that occur during the API call
                  console.error('Error fetching beautySpa by specialization:', error);
                  this.errorMessage = 'Error fetching beautySpa by specialization. Please try again later.';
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