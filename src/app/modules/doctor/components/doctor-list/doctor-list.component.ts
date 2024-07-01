import { Component, Input, OnInit, OnDestroy, ViewChild, TemplateRef, ChangeDetectorRef } from '@angular/core';
import { DoctorsService } from '../../services/doctors.service';
import { ActivatedRoute, Router } from '@angular/router';
import { Subscription } from 'rxjs';
import { MatDialog } from '@angular/material/dialog';

@Component({
  selector: 'app-doctor-list',
  templateUrl: './doctor-list.component.html',
  styleUrls: ['./doctor-list.component.css'],
})
export class DoctorListComponent implements OnInit, OnDestroy {
  doctorsList: any;
  doctorId: any;
  isShaking: boolean = false;
  loading: boolean = true; // Use this flag for showing spinner
  dataLoaded: boolean = false; // Flag to track if data is loaded for current specialization
  private routeSubscription!: Subscription;

  @ViewChild('errorDialog') errorDialog!: TemplateRef<any>;
  errorMessage: string = '';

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

  currentIndex = 0;
  pSize = 4;
  currentPage = 1;
  autoSwipeInterval: any;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private doctorService: DoctorsService,
    private cdr: ChangeDetectorRef,
    public dialog: MatDialog
  ) {}

  ngOnInit(): void {
    this.routeSubscription = this.route.paramMap.subscribe((params) => {
      this.doctorId = params.get('specializationId');
      if (this.doctorId) {
        this.getSpecialization(parseInt(this.doctorId));
      } else {
        this.getDoctors();
      }
    });

    this.autoSwipeInterval = setInterval(() => {
      this.nextImage();
    }, 3000);
  }

  getDoctors(): void {
    const cachedData = localStorage.getItem('doctorsList');
    if (cachedData) {
      this.doctorsList = JSON.parse(cachedData);
      this.loading = false;
      this.dataLoaded = true;
    } else {
      this.doctorService.getDoctors().subscribe(
        (data) => {
          this.doctorsList = data;
          localStorage.setItem('doctorsList', JSON.stringify(this.doctorsList));
          this.loading = false;
          this.dataLoaded = true;
        },
        (error) => {
          console.error('Error fetching doctors:', error);
          this.errorMessage = 'Error fetching doctors. Please try again later.';
          this.loading = false;
        }
      );
    }
  }

  getSpecialization(specializationId: number): void {
    const cachedSpecializationId = localStorage.getItem('specializationId');
    const cachedData = localStorage.getItem('doctorsList');
    
    if (cachedSpecializationId && cachedData && parseInt(cachedSpecializationId) === specializationId) {
        this.doctorsList = JSON.parse(cachedData);
        this.loading = false;
        this.dataLoaded = true;
    } else {
      
        this.doctorService.getDoctorsBySpecialization(specializationId).subscribe(
            (data) => {
                this.doctorsList = data.body;
                localStorage.setItem('doctorsList', JSON.stringify(this.doctorsList));
                localStorage.setItem('specializationId', specializationId.toString());
                this.loading = false;
                this.dataLoaded = true;
                this.showErrorDialog('No data found');
            },
            (error) => {
                console.error('Error fetching doctors by specialization:', error);
                this.errorMessage = 'Error fetching doctors by specialization. Please try again later.';
                this.loading = false;
                this.showErrorDialog('Error fetching data');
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
      this.nextImage();
      event.target.scrollLeft = 0;
    }
  }

  isWeekday(day: string): boolean {
    const date = new Date();
    const dayOfWeek = date.getDay();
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
      this.isShaking = true;
      setTimeout(() => {
        this.isShaking = false;
      }, 1000);
    } else {
      console.error('WhatsApp number not provided');
    }
  }

  makePhoneCall(contactNumber: string): void {
    if (contactNumber) {
      const cleanedNumber = contactNumber.replace(/\D/g, '');
      window.open(`tel:${cleanedNumber}`);
      this.isShaking = true;
      setTimeout(() => {
        this.isShaking = false;
      }, 1000);
    } else {
      console.error('Contact number not provided');
    }
  }

 
  showErrorDialog(message: string): void {
    this.loading = false; // Hide spinner
    this.cdr.detectChanges();
    this.errorMessage = message;
    this.dialog.open(this.errorDialog);
  }

  closeErrorDialog(): void {
    this.dialog.closeAll();
  }
}
