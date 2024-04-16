
import { Component, OnInit ,Input} from '@angular/core';
import { BeautySpaService } from '../../services/beauty-spa.service';
import { ActivatedRoute } from '@angular/router';
import { Observable } from 'rxjs';
@Component({
  selector: 'app-beauty-spa-list',
  templateUrl: './beauty-spa-list.component.html',
  styleUrls: ['./beauty-spa-list.component.css']
})
export class BeautySpaListComponent implements OnInit {
  specializationId: any;
  beautySpaList: any[] = []; // Initialize as an array


  isShaking: boolean = false;

  @Input() images: { url: string }[] = [
    { url: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRY0N-xFW4v8QF0zJVqer0Nm8qGLSdPNUwthQ&s' },
    { url: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRY0N-xFW4v8QF0zJVqer0Nm8qGLSdPNUwthQ&s' },
    { url: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRY0N-xFW4v8QF0zJVqer0Nm8qGLSdPNUwthQ&s' }
  ];
  autoSwipeInterval: any;
  currentIndex = 0;

  pSize=4;
  currentPage=1;

  // isLoading: boolean = false;
  constructor(private route: ActivatedRoute, private beautySpaService: BeautySpaService) { }
  ngOnInit(): void {
    this.route.paramMap.subscribe(params => {
      this.specializationId = params.get('specializationId');
      if (this.specializationId) {
        this.getBeautyspaSpecialization(parseInt(this.specializationId));
      } else {
        this.getBeautySpaData(); 
        // this.isLoading = false;
      }
    });
  }
  getBeautyspaSpecialization(specializationId: number): void {
    // this.isLoading = true; 
    this.beautySpaService.getBeautyspaSpecialization(specializationId).subscribe(
      (data: any) => {
        this.beautySpaList = data.body;
        console.log('Beauty Spa List:', this.beautySpaList);
        localStorage.setItem('beauty-spa by specialization', JSON.stringify(this.beautySpaList));
        // this.isLoading = false;

      },
      (error: any) => {
        console.error('Error fetching beauty spa data:', error);
      }
    );
  }
  getBeautySpaData(): void {
    // this.isLoading = true; 
    this.beautySpaService.getBeautySpaData().subscribe(
      (data: any) => {
        this.beautySpaList = data.body;
        console.log('Beauty Spa data:', this.beautySpaList);
        // this.isLoading = false;
      },
      (error: any) => {
        console.error('Error fetching beauty spa data:', error);
        // this.isLoading = false; 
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