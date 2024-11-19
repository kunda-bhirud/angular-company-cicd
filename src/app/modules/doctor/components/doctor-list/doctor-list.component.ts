import { Component, Input, OnInit, OnDestroy, ViewChild, TemplateRef, ChangeDetectorRef } from '@angular/core';
import { DoctorsService } from '../../services/doctors.service';
import { ActivatedRoute, Router } from '@angular/router';
import { Subscription } from 'rxjs';
import { MatDialog } from '@angular/material/dialog';
import { FormsModule } from '@angular/forms';
@Component({
  selector: 'app-doctor-list',
  templateUrl: './doctor-list.component.html',
  styleUrls: ['./doctor-list.component.css'],
})
export class DoctorListComponent implements OnInit, OnDestroy {
  doctorsList: any[] = [];
  displayedDoctorsList: any[] = [];
  doctorId: any;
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
    { url: 'https://img.freepik.com/premium-photo/medical-concept-indian-beautiful-female-doctor-white-coat-with-stethoscope-waist-up-medical-student-woman-hospital-worker-looking-camera-smiling-studio-blue-background_185696-621.jpg?size=338&ext=jpg&ga=GA1.1.1224184972.1712016000&semt=sph' },
    { url: 'https://img.freepik.com/premium-photo/medical-concept-indian-beautiful-female-doctor-white-coat-with-stethoscope-waist-up-medical-student-woman-hospital-worker-looking-camera-smiling-studio-blue-background_185696-621.jpg?size=338&ext=jpg&ga=GA1.1.1224184972.1712016000&semt=sph' },
    { url: 'https://img.freepik.com/premium-photo/medical-concept-indian-beautiful-female-doctor-white-coat-with-stethoscope-waist-up-medical-student-woman-hospital-worker-looking-camera-smiling-studio-blue-background_185696-621.jpg?size=338&ext=jpg&ga=GA1.1.1224184972.1712016000&semt=sph' }
  ];

  currentIndex = 0;
  autoSwipeInterval: any;
  loadedPages: Set<number> = new Set();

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
      this.currentPage = 1;
      this.doctorsList = [];
      this.loadedPages.clear();
      if (this.doctorId) {
        this.getSpecialization(parseInt(this.doctorId));
      } else {
        this.getDoctors();
      }
    });

    this.autoSwipeInterval = setInterval(() => {
      this.nextImage();
    }, 3000);

    window.addEventListener('scroll', this.scrollHandler.bind(this));
  }

  getDoctors(): void {
    this.loading = true;
    const cachedData = localStorage.getItem('doctorsList');
    if (cachedData) {
      this.doctorsList = JSON.parse(cachedData);
      this.loading = false;
      this.dataLoaded = true;
      this.loadPage(1);
    } else {
      this.doctorService.getDoctors().subscribe(
        (data) => {
          // this.doctorsList = data;
          localStorage.setItem('doctorsList', JSON.stringify(this.doctorsList));
          this.loading = false;
          this.dataLoaded = true;
          this.loadPage(1);
        },
        (error) => {
          console.error('Error fetching doctors:', error);
          this.errorMessage = 'Error fetching doctors. Please try again later.';
          this.loading = false;
          this.showErrorDialog(this.errorMessage);
        }
      );
    }
  }

  getSpecialization(specializationId: number): void {
    this.loading = true;
    const cachedSpecializationId = localStorage.getItem('specializationId');
    const cachedData = localStorage.getItem('doctorsList');

    if (cachedSpecializationId && cachedData && parseInt(cachedSpecializationId) === specializationId) {
      this.doctorsList = JSON.parse(cachedData);
      this.loading = false;
      this.dataLoaded = true;
      this.loadPage(1);
    } else {
      this.doctorService.getDoctorsBySpecialization(specializationId).subscribe(
        (data) => {
          this.doctorsList = data.body;
          localStorage.setItem('doctorsList', JSON.stringify(this.doctorsList));
          localStorage.setItem('specializationId', specializationId.toString());
          this.loading = false;
          this.dataLoaded = true;
          this.loadPage(1);
        },
        (error) => {
          console.error('Error fetching doctors by specialization:', error);
          this.errorMessage = 'Error fetching doctors by specialization. Please try again later.';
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
      const endIndex = Math.min(page * this.pageSize, this.doctorsList.length);
      const pageData = this.doctorsList.slice(startIndex, endIndex);
      
      if (page === 1) {
        this.displayedDoctorsList = pageData;
      } else {
        this.displayedDoctorsList = [...this.displayedDoctorsList, ...pageData];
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
  navigateTodoctorDetails(doctor: any): void {
    this.doctorService.  setSelectedDoctor(doctor); // Set the selected trader in the service
    this.router.navigate(['/doctors-details']); // Navigate to the trader details page
   this.loading = true;
  }
}
