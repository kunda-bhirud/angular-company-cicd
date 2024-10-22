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
    this.loading=true;
   this.loadSchoolInfo(1);
  }

  loadSchoolInfo(specializationId: number): void {
    const cachedSchool = localStorage.getItem('schoolInfo');
    if (cachedSchool) {
      // If data is available in local storage, use it and hide the spinner
      this.schoolList = JSON.parse(cachedSchool);
      this.displayedSchoolList = this.schoolList.slice(0, this.pageSize); // Load initial data
      this.loading = false; // Stop the spinner since the data is already available
      this.dataLoaded = true; // Mark data as loaded
    } else {
      // If no data in local storage, fetch from the server
      this.schoolService.getSchoolInfo(specializationId).subscribe(
        (response: any) => {
          console.log('School Information:', response);
          this.schoolList = response.body || response;
          this.displayedSchoolList = this.schoolList.slice(0, this.pageSize); // Load initial data
          localStorage.setItem('schoolInfo', JSON.stringify(this.schoolList)); // Store data in local storage
          this.loading = false; // Stop loading spinner after data is fetched
          this.dataLoaded = true; // Mark data as loaded
        },
        (error) => {
          console.error('Error fetching school information:', error);
          this.errorMessage = 'Error loading school data';
          this.loading = false; // Stop loading spinner in case of error
          this.showErrorDialog(this.errorMessage); // Show error dialog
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
      this.loading = true; // Show spinner when new page is loading
      const startIndex = (page - 1) * this.pageSize;
      const endIndex = Math.min(page * this.pageSize, this.schoolList.length);
      const pageData = this.schoolList.slice(startIndex, endIndex);
  
      if (page === 1) {
        this.displayedSchoolList = pageData;
      } else {
        this.displayedSchoolList = [...this.displayedSchoolList, ...pageData];
      }
  
      this.loadedPages.add(page);
      this.loading = false; // Stop spinner when page load is complete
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
  navigateToSchoolDetails(school: any): void {
    this.schoolService.setSelectedSchool(school); // Set the selected trader in the service
    this.router.navigate(['/school-details']); // Navigate to the trader details page
  }
  truncateAddress(address: string, wordLimit: number): string {
    const words = address.split(' ');
    if (words.length > wordLimit) {
      return words.slice(0, wordLimit).join(' ') + '...';
    }
    return address;
  }
  
  
}