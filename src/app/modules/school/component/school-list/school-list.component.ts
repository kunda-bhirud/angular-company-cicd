import { Component, Input, OnInit, OnDestroy, ViewChild, TemplateRef, ChangeDetectorRef } from '@angular/core';
import { SchoolService } from '../../service/school.service';
import { ActivatedRoute, Router } from '@angular/router';
import { Subscription } from 'rxjs';
import { MatDialog } from '@angular/material/dialog';
import { CommonModule } from '@angular/common';


@Component({
  selector: 'app-school-list',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './school-list.component.html',
  styleUrl: './school-list.component.css'
})
export class SchoolListComponent implements OnInit, OnDestroy {
  schoolList: any[] = [];
  displayedSchoolList: any[] = [];
  schoolId: any;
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
    { url: 'https://dwgyu36up6iuz.cloudfront.net/heru80fdn/image/upload/c_fill,d_placeholder_architecturaldigest.png,fl_progressive,g_face,h_1080,q_80,w_1920/v1511988618/architecturaldigest_Most-Beautiful-Public-High-Schools-in-America.jpg?mbid=social_retweet' },
    { url: 'https://dwgyu36up6iuz.cloudfront.net/heru80fdn/image/upload/c_fill,d_placeholder_architecturaldigest.png,fl_progressive,g_face,h_1080,q_80,w_1920/v1511988618/architecturaldigest_Most-Beautiful-Public-High-Schools-in-America.jpg?mbid=social_retweet' },
    { url: 'https://dwgyu36up6iuz.cloudfront.net/heru80fdn/image/upload/c_fill,d_placeholder_architecturaldigest.png,fl_progressive,g_face,h_1080,q_80,w_1920/v1511988618/architecturaldigest_Most-Beautiful-Public-High-Schools-in-America.jpg?mbid=social_retweet' }
  ];

  currentIndex = 0;
  autoSwipeInterval: any;
  loadedPages: Set<number> = new Set();

  specializationId: number = 1;
  
  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private schoolService: SchoolService,
    private cdr: ChangeDetectorRef,
    public dialog: MatDialog
  ) {}

  ngOnInit(): void {
    this.routeSubscription = this.route.paramMap.subscribe((params) => {
      this.schoolId = params.get('specializationId');
      this.currentPage = 1;
      this.schoolList = [];
      this.loadedPages.clear();
      if (this.schoolId) {
        this.getSpecialization(parseInt(this.schoolId));
      } else {
        this.getSchools();
      }
    });

    this.autoSwipeInterval = setInterval(() => {
      this.nextImage();
    }, 3000);

    window.addEventListener('scroll', this.scrollHandler.bind(this));
  }

  getSchools(): void {
    this.loading = true;
    const cachedData = localStorage.getItem('schoolList');
    if (cachedData) {
      this.schoolList = JSON.parse(cachedData);
      this.loading = false;
      this.dataLoaded = true;
      this.loadPage(1);
    } else {
      this.schoolService.getSchool().subscribe(
        (data) => {
          this.schoolList = data;
          localStorage.setItem('schoolList', JSON.stringify(this.schoolList));
          this.loading = false;
          this.dataLoaded = true;
          this.loadPage(1);
        },
        (error) => {
          console.error('Error fetching schools:', error);
          this.errorMessage = 'Error fetching schools. Please try again later.';
          this.loading = false;
          this.showErrorDialog(this.errorMessage);
        }
      );
    }
  }

  getSpecialization(specializationId: number): void {
    this.loading = true;
    const cachedSpecializationId = localStorage.getItem('specializationId');
    const cachedData = localStorage.getItem('schoolList');

    if (cachedSpecializationId && cachedData && parseInt(cachedSpecializationId) === specializationId) {
      this.schoolList = JSON.parse(cachedData);
      this.loading = false;
      this.dataLoaded = true;
      this.loadPage(1);
    } else {
      this.schoolService.getSchoolBySpecialization(specializationId).subscribe(
       
        (data) => {
          this.schoolList = data.body;
          console.log('schoollistdatafetch');
          localStorage.setItem('schoolList', JSON.stringify(this.schoolList));
          localStorage.setItem('specializationId', specializationId.toString());
          this.loading = false;
          this.dataLoaded = true;
          this.loadPage(1);
        },
        (error) => {
          console.error('Error fetching schools by specialization:', error);
          this.errorMessage = 'Error fetching schools by specialization. Please try again later.';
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
      const endIndex = Math.min(page * this.pageSize, this.schoolList.length);
      const pageData = this.schoolList.slice(startIndex, endIndex);
      
      if (page === 1) {
        this.displayedSchoolList = pageData;
      } else {
        this.displayedSchoolList = [...this.displayedSchoolList, ...pageData];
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

  onGetDirection(address: string): void {
    this.router.navigate(['/map-view'], { queryParams: { address } });
  }

  onMouseOver() {
    this.isShaking = true;
  }

  onMouseOut() {
    this.isShaking = false;
  }
  navigateToSchool(specializationId: number) {
    this.router.navigate(['/school', specializationId]);
  }
  

}
