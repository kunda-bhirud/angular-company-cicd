import { Component, Input, OnInit, OnDestroy } from '@angular/core';
import { DoctorsService } from '../../services/doctors.service';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-doctor-list',
  templateUrl: './doctor-list.component.html',
  styleUrls: ['./doctor-list.component.css'],
})
export class DoctorListComponent implements OnInit, OnDestroy {
  doctorsList: any;
  doctorId: any;
  isShaking: boolean = false;
  @Input() images: { url: string }[] = [
    {
      url: 'https://img.freepik.com/premium-photo/medical-concept-indian-beautiful-female-doctor-white-coat-with-stethoscope-waist-up-medical-student-woman-hospital-worker-looking-camera-smiling-studio-blue-background_185696-621.jpg?size=338&ext=jpg&ga=GA1.1.1224184972.1712016000&semt=sph',
    },
    {
      url: 'https://img.freepik.com/premium-photo/medical-concept-indian-beautiful-female-doctor-white-coat-with-stethoscope-waist-up-medical-student-woman-hospital-worker-looking-camera-smiling-studio-blue-background_185696-621.jpg?size=338&ext=jpg&ga=GA1.1.1224184972.1712016000&semt=sph',
    },
    {
      url: 'https://img.freepik.com/premium-photo/medical-concept-indian-beautiful-female-doctor-white-coat-with-stethoscope-waist-up-medical-student-woman-hospital-worker-looking-camera-smiling-studio-blue-background_185696-621.jpg?size=338&ext=jpg&ga=GA1.1.1224184972.1712016000&semt=sph',
    },
  ];
  autoSwipeInterval: any;
  currentIndex = 0;

  pSize = 4;
  currentPage = 1;

  // thumbnails: { url: string }[] = [
  //   { url: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRM6PDj_g9V3qSHUMXU3OEFMTeYEl09JtYw9Q&s' },
  
  // ];
  

  constructor(
    private route: ActivatedRoute,
    private doctorService: DoctorsService
  ) {}
  ngOnInit(): void {
    this.route.paramMap.subscribe((params) => {
      this.doctorId = params.get('specializationId');
      if (this.doctorId) {
        this.getSpecialization(parseInt(this.doctorId));
      } else {
        this.getDoctors();
      }
    });
    setInterval(() => {
      this.nextImage();
    }, 3000);
  }

  getDoctors(): void {
    this.doctorService.getDoctors().subscribe(
      (data) => {
        this.doctorsList = data;
        localStorage.setItem('doctorsList', JSON.stringify(this.doctorsList));
        console.log('Doctors List:', this.doctorsList);
        // this.fetchPageData();
      },
      (error) => {
        console.error('Error fetching doctors:', error);
      }
    );
  }
  getSpecialization(specializationId: number): void {
    this.doctorService.getDoctorsBySpecialization(specializationId).subscribe(
      (data) => {
        this.doctorsList = data.body;
        localStorage.setItem('doctorsList', JSON.stringify(this.doctorsList));
        console.log('Doctors by specialization:', this.doctorsList);
        // this.fetchPageData();
      },
      (error) => {
        console.error('Error fetching doctors by specialization:', error);
      }
    );
  }
  ngOnDestroy(): void {
    if (this.autoSwipeInterval) {
      clearInterval(this.autoSwipeInterval);
    }
  }
  goToImage(index: number) {
    this.currentIndex = index;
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
      // If scrolled 30% or more, show the next image
      this.nextImage();
      // Reset the scroll position to the left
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
