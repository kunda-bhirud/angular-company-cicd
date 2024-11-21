import { Component, Input, OnInit, OnDestroy, ViewChild, TemplateRef, ChangeDetectorRef } from '@angular/core';
import { DoctorsService } from '../../services/doctors.service';
import { ActivatedRoute, Router } from '@angular/router';
import { Subscription } from 'rxjs';
import { MatDialog } from '@angular/material/dialog';
import { UserType, ApiResponse } from '../../doctor-interface';

@Component({
  selector: 'app-doctor-list',
  templateUrl: './doctor-list.component.html',
  styleUrls: ['./doctor-list.component.css'],
})
export class DoctorListComponent implements OnInit, OnDestroy {
  doctorsList: UserType[] = [];
  displayedDoctorsList: UserType[] = [];
  doctorId: number | undefined = undefined;
  isShaking: boolean = false;
  loading: boolean = true;
  dataLoaded: boolean = false;
  private routeSubscription!: Subscription;

  currentPage = 1;
  pageSize = 10; 
  totalPages = 0; 

  @ViewChild('errorDialog') errorDialog!: TemplateRef<string>;
  errorMessage: string = '';

  @Input() images: { url: string }[] = [
    { url: 'https://img.freepik.com/premium-photo/medical-concept-indian-beautiful-female-doctor-white-coat-with-stethoscope-waist-up-medical-student-woman-hospital-worker-looking-camera-smiling-studio-blue-background_185696-621.jpg?size=338&ext=jpg' },
    { url: 'https://img.freepik.com/premium-photo/medical-concept-indian-beautiful-female-doctor-white-coat-with-stethoscope-waist-up-medical-student-woman-hospital-worker-looking-camera-smiling-studio-blue-background_185696-621.jpg?size=338&ext=jpg' },
    { url: 'https://img.freepik.com/premium-photo/medical-concept-indian-beautiful-female-doctor-white-coat-with-stethoscope-waist-up-medical-student-woman-hospital-worker-looking-camera-smiling-studio-blue-background_185696-621.jpg?size=338&ext=jpg' },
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

<<<<<<< HEAD
  ngOnInit() {
=======
   /**
   * Lifecycle hook to initialize the component, sets up the route subscription and image slider
   */
  ngOnInit(): void {
>>>>>>> 153435afa8ce4d64ab522a78f5f66a8763c7c1fa
    this.routeSubscription = this.route.paramMap.subscribe((params) => {
      const specializationId = params.get('specializationId');
      this.doctorId = specializationId ? parseInt(specializationId, 10) : undefined;
      this.currentPage = 1;
      this.doctorsList = [];
      this.loadedPages.clear();

      if (this.doctorId) {
        this.getSpecialization(this.doctorId);
      } else {
        this.getDoctors();
      }
    });

    // Automatic image slider
    this.autoSwipeInterval = setInterval(() => {
      this.nextImage();
    }, 3000);

    window.addEventListener('scroll', this.scrollHandler.bind(this));
  }

    /**
   * Fetches the list of doctors from local storage or API and updates the pagination
   */
  getDoctors(): void {
    this.loading = true;
    const cachedData = localStorage.getItem('doctorsList');

    if (cachedData) {
      this.doctorsList = JSON.parse(cachedData) as UserType[];
      this.updateTotalPages();
      this.loadPage(1);
      this.loading = false;
      this.dataLoaded = true;
    } else {
      this.doctorService.getDoctors().subscribe(
        (response: ApiResponse<UserType[]>) => {
          if (response.body) {
            this.doctorsList = response.body;
            this.updateTotalPages();
            localStorage.setItem('doctorsList', JSON.stringify(this.doctorsList));
            this.loadPage(1);
            this.loading = false;
            this.dataLoaded = true;
          } else {
            this.handleError('No doctors found.');
          }
        },
        () => this.handleError('Error fetching doctors. Please try again later.')
      );
    }
  }

   /**
   * Fetches doctors by specialization from local storage or API and updates the pagination
   * @param specializationId The ID of the specialization
   */
  getSpecialization(specializationId: number): void {
    this.loading = true;
    const cachedData = localStorage.getItem('specializationId');
    const cachedDoctors = localStorage.getItem('doctorsList');

    if (cachedData && cachedDoctors && parseInt(cachedData, 10) === specializationId) {
      this.doctorsList = JSON.parse(cachedDoctors) as UserType[];
      this.updateTotalPages();
      this.loadPage(1);
      this.loading = false;
      this.dataLoaded = true;
    } else {
      this.doctorService.getDoctorsBySpecialization(specializationId).subscribe(
        (response: ApiResponse<UserType[]>) => {
          if (response.body) {
            this.doctorsList = response.body;
            this.updateTotalPages();
            localStorage.setItem('specializationId', specializationId.toString());
            localStorage.setItem('doctorsList', JSON.stringify(this.doctorsList));
            this.loadPage(1);
            this.loading = false;
            this.dataLoaded = true;
          } else {
            this.handleError('No doctors found for this specialization.');
          }
        },
        () => this.handleError('Error fetching specialization data.')
      );
    }
  }

   /** Cleanup subscriptions and intervals when the component is destroyed */
  ngOnDestroy(): void {
    if (this.autoSwipeInterval) clearInterval(this.autoSwipeInterval);
    if (this.routeSubscription) this.routeSubscription.unsubscribe();
    window.removeEventListener('scroll', this.scrollHandler.bind(this));
  }

    /** Moves to the next image in the image slider */
  nextImage(): void {
    this.currentIndex = (this.currentIndex + 1) % this.images.length;
  }

   /** Moves to the previous image in the image slider */
  prevImage(): void {
    this.currentIndex = (this.currentIndex - 1 + this.images.length) % this.images.length;
  }

   /**
   * Loads a specific page of doctors for pagination
   * @param page The page number to load
   */
  loadPage(page: number): void {
    if (page <= this.totalPages && !this.loadedPages.has(page)) {
      const startIndex = (page - 1) * this.pageSize;
      const pageData = this.doctorsList.slice(startIndex, startIndex + this.pageSize);

      this.displayedDoctorsList = [...this.displayedDoctorsList, ...pageData];
      this.loadedPages.add(page);
    }
  }

  /** Handles the scroll event to trigger lazy loading of pages when reaching the bottom of the page */
  scrollHandler(): void {
    const threshold = 100;
    const position = window.pageYOffset + window.innerHeight;
    const documentHeight = document.documentElement.scrollHeight;

    if (position + threshold >= documentHeight && this.currentPage < this.totalPages && !this.loading) {
      this.currentPage++;
      this.loadPage(this.currentPage);
    }
  }

   /**
   * Opens a WhatsApp chat with the specified number
   * @param whatsappNumber The WhatsApp number to chat with
   */
  openWhatsAppChat(whatsappNumber: string): void {
    const whatsappUrl = `https://wa.me/${whatsappNumber}`;
    window.open(whatsappUrl, '_blank');
  }

   /**
   * Makes a phone call to the specified contact number
   * @param contactNumber The contact number to dial
   */
  makePhoneCall(contactNumber: string): void {
    window.location.href = `tel:${contactNumber}`;
  }

   /**
   * Navigates to the doctor details page with the selected doctor
   * @param doctor The doctor to navigate to
   */
  navigateToDoctorDetails(doctor: UserType): void {
    this.doctorService.setSelectedDoctor(doctor);
    this.router.navigate(['/doctors-details']);
  }

    /**
   * Updates the total number of pages based on the doctors list
   */
  private updateTotalPages(): void {
    this.totalPages = Math.ceil(this.doctorsList.length / this.pageSize);
  }

    /**
   * Updates the total number of pages based on the doctors list
   */
  private handleError(message: string): void {
    this.errorMessage = message;
    this.loading = false;
    this.showErrorDialog(message);
  }

  showErrorDialog(errorMessage: string): void {
    this.dialog.open(this.errorDialog, { data: { message: errorMessage } });
  }

  closeErrorDialog(): void {
    this.dialog.closeAll();
  }
  goToImage(index: number): void {
    this.currentIndex = index;
  }

  isWeekday(day: string): boolean {
    const weekdays = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'];
    return weekdays.includes(day);
  }
  onGetDirection(address: string): void {
    const encodedAddress = encodeURIComponent(address);
    const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodedAddress}`;
    window.open(mapsUrl, '_blank');
  }
  
}
