import { Component, Input, OnInit, OnDestroy, ViewChild, TemplateRef, ChangeDetectorRef } from '@angular/core';
import { StudioService } from '../../services/studio.service'; // Update the service import
import { ActivatedRoute, Router } from '@angular/router';
import { Subscription } from 'rxjs';
import { MatDialog } from '@angular/material/dialog';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-studio-list', // Update the selector
  standalone: true,
  imports: [CommonModule,],
  templateUrl: './studio-list.component.html', // Update the template URL
  styleUrls: ['./studio-list.component.css'], // Update the style URL
})

export class StudioListComponent implements OnInit, OnDestroy {
  studioList: any[] = []; // Rename doctorsList to studioList
  displayedStudioList: any[] = []; // Rename displayedDoctorsList to displayedStudioList
  studioId: any; // Update doctorId to specializationId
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
    { url: 'https://img.freepik.com/premium-photo/studio-image1.jpg' },
    { url: 'https://img.freepik.com/premium-photo/studio-image2.jpg' },
    { url: 'https://img.freepik.com/premium-photo/studio-image3.jpg' }
  ];
  currentIndex = 0;
  autoSwipeInterval: any;
  loadedPages: Set<number> = new Set();

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private studioService: StudioService, // Update the service
    private cdr: ChangeDetectorRef,
    public dialog: MatDialog
  ) {}

  ngOnInit(): void {
    this.routeSubscription = this.route.paramMap.subscribe((params) => {
      this.studioId = params.get('specialization_id');
      this.currentPage = 1;
      this.studioList= [];
      this.loadedPages.clear();
      if (this.studioId) {
        this.getStudioCategory(parseInt(this.studioId));
      } 
    });
    this.autoSwipeInterval = setInterval(() => {
      this.nextImage();
    }, 3000);
    window.addEventListener('scroll', this.scrollHandler.bind(this));
  }

  getStudioCategory(categoryId: number): void {
    this.loading = true;
    const cachedCategoryId = localStorage.getItem('categoryId');
    const cachedData = localStorage.getItem('studioList');
    if (cachedCategoryId && cachedData && parseInt(cachedCategoryId) === categoryId) {
      this.studioList = JSON.parse(cachedData);
      this.loading = false;
      this.dataLoaded = true;
      this.loadPage(1);
    } else {
      this.studioService.getStudioBySpecialization(categoryId).subscribe(
        (data: any) => {
          if (data && Array.isArray(data.body)) {
            this.studioList = data.body;
            console.log('Fetched studio list:', this.studioList); // Add this line
            localStorage.setItem('studioList', JSON.stringify(this.studioList));
            localStorage.setItem('categoryId', categoryId.toString());
            this.loadPage(1);  // Load the first page of data
          } else {
            // Handle non-array response, such as an error message
            this.studioList = []; // Ensure it's an array
            this.errorMessage = 'Invalid data received';
          }
        },
        (error: any) => {
          console.error('Error fetching studio services:', error);
          this.errorMessage = 'Error fetching studio services. Please try again later.';
          this.studioList = []; // Set to an empty array to avoid issues with *ngFor
        }
      );
    }
  }

  ngOnDestroy(): void {
    // Clean up resources when the component is destroyed
    if (this.autoSwipeInterval) {
      clearInterval(this.autoSwipeInterval); // Clear the image auto-swiping interval
    }
    if (this.routeSubscription) {
      this.routeSubscription.unsubscribe(); // Unsubscribe from the route changes
    }
    window.removeEventListener('scroll', this.scrollHandler.bind(this)); // Remove scroll event listener
  }

  goToImage(index: number) {
    this.currentIndex = index; // Set the current image index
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
      const endIndex = Math.min(page * this.pageSize, this.studioList.length);
      const pageData = this.studioList.slice(startIndex, endIndex);
      
      if (page === 1) {
        this.displayedStudioList = pageData;
      } else {
        this.displayedStudioList = [...this.displayedStudioList, ...pageData];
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
    const whatsappUrl = `https://wa.me/${whatsappNumber}`; // Update the URL
    window.open(whatsappUrl, '_blank');
  }

  makePhoneCall(contactNumber: string): void {
    const phoneUrl = `tel:${contactNumber}`; // Update the URL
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

  navigateToStudioDetails(id: number): void {
    this.router.navigate(['/studio-details', id]);
  }
}
