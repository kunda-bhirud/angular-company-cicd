import { Component, Input, OnInit, OnDestroy, ViewChild, TemplateRef, ChangeDetectorRef } from '@angular/core';
import { GoldshopService } from '../../services/goldshop.service'; // Update the service import
import { ActivatedRoute, Router } from '@angular/router';
import { Subscription } from 'rxjs';
import { MatDialog } from '@angular/material/dialog';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-goldshop-list', // Update the selector
  standalone: true,
  imports: [CommonModule],
  templateUrl: './goldshop-list.component.html', // Update the template URL
  styleUrls: ['./goldshop-list.component.css'], // Update the style URL
})
export class GoldshopListComponent implements OnInit, OnDestroy {
  goldshopList: any[] = [];
  displayedGoldshopList: any[] = []; 
  goldshopId: any; 
  isShaking: boolean = false;
  loading: boolean = true;
  dataLoaded: boolean = false;
  private routeSubscription!: Subscription;
  currentPage = 1;
  pageSize = 10; // Number of items to load per page
  totalPages = 2; // Total number of pages based on data length
  @ViewChild('errorDialog') errorDialog!: TemplateRef<any>;
  errorMessage: string = '';
  @Input() images: { url: string }[] = [
    { url: 'https://s3.amazonaws.com/s3hardwareinfo/image1.jpg' },
    { url: 'https://s3.amazonaws.com/s3hardwareinfo/image2.jpg' },
    { url: 'https://s3.amazonaws.com/s3hardwareinfo/image.jpg' }
  ];
  currentIndex = 0;
  autoSwipeInterval: any;
  loadedPages: Set<number> = new Set();

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private goldshopService: GoldshopService, // Update the service
    private cdr: ChangeDetectorRef,
    public dialog: MatDialog
  ) {}

  ngOnInit(): void {
    this.routeSubscription = this.route.paramMap.subscribe((params) => {
      this.goldshopId = params.get('specialization_id');
      this.currentPage = 1;
      this.goldshopList = [];
      this.loadedPages.clear();
      if (this.goldshopId) {
        this.getGoldshopCategory(parseInt(this.goldshopId));
      }
    });
    this.autoSwipeInterval = setInterval(() => {
      this.nextImage();
    }, 3000);
  }

  getGoldshopCategory(categoryId: number): void {
    this.loading = true;
    const cachedCategoryId = localStorage.getItem('categoryId');
    const cachedData = localStorage.getItem('goldshopList');
  
    // Check if cached data is being used
    if (cachedCategoryId && cachedData && parseInt(cachedCategoryId) === categoryId) {
      console.log('Using cached data:', cachedData); // Add this for debugging
      this.goldshopList = JSON.parse(cachedData);
      this.loading = false;
      this.dataLoaded = true;
      this.loadPage(1);
    } else {
      this.goldshopService.getGoldshopsBySpecialization(categoryId).subscribe(
        (data: any) => {
          this.displayedGoldshopList = data.goldshops; // Update for goldshop
          console.log('Goldshop Data:', this.displayedGoldshopList); // Check if data is correct
          // Log the response to see what is being returned
          console.log('Fetched data from API:', data);
          
          if (data && data.body && data.body.length > 0) {
            this.goldshopList = data.body; // Update for goldshop
            localStorage.setItem('goldshopList', JSON.stringify(this.goldshopList)); // Update for goldshop
            localStorage.setItem('categoryId', categoryId.toString());
            this.loading = false;
            this.dataLoaded = true;
            this.loadPage(1);
          } else {
            // Handle case where no data is returned
            this.errorMessage = 'No goldshops found for the selected category.'; // Update for goldshop
            this.loading = false;
            this.showErrorDialog(this.errorMessage);
          }
        },
        (error: any) => {
          console.error('Error fetching goldshop services by category:', error); // Update for goldshop
          this.errorMessage = 'Error fetching goldshop services by category. Please try again later.'; // Update for goldshop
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
      const endIndex = Math.min(page * this.pageSize, this.goldshopList.length); // Update for goldshop
      const pageData = this.goldshopList.slice(startIndex, endIndex); // Update for goldshop
      
      if (page === 1) {
        this.displayedGoldshopList = pageData; // Update for goldshop
      } else {
        this.displayedGoldshopList = [...this.displayedGoldshopList, ...pageData]; // Update for goldshop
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
  
  navigateToGoldshopDetails(goldshop: any): void { // Update for goldshop
    this.goldshopService.setSelectedGoldshop(goldshop); // Set the selected goldshop in the service
    this.router.navigate(['/goldshop-details']); // Navigate to the goldshop details page
    this.loading = true;
  }
}
