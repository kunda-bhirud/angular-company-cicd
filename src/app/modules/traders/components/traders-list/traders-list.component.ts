import { Component, Input, OnInit, OnDestroy, ViewChild, TemplateRef, ChangeDetectorRef } from '@angular/core';
import { TradersService } from '../../services/traders.service'; // Update the service import
import { ActivatedRoute, Router } from '@angular/router';
import { Subscription } from 'rxjs';
import { MatDialog } from '@angular/material/dialog';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-traders-list', // Update the selector
  standalone: true,
  imports: [CommonModule],
  templateUrl: './traders-list.component.html', // Update the template URL
  styleUrls: ['./traders-list.component.css'], // Update the style URL
})
export class TradersListComponent implements OnInit, OnDestroy {
  tradersList: any[] = []; // Rename electricalList to tradersList
  displayedTradersList: any[] = []; // Rename displayedElectricalList to displayedTradersList
  tradersId: any; // Update electricalId to tradersId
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
    private tradersService: TradersService, // Update the service
    private cdr: ChangeDetectorRef,
    public dialog: MatDialog
  ) {}

  ngOnInit(): void {
    this.routeSubscription = this.route.paramMap.subscribe((params) => {
      this.tradersId = params.get('specialization_id');
      this.currentPage = 1;
      this.tradersList = [];
      this.loadedPages.clear();
      if (this.tradersId) {
        this.getTradersCategory(parseInt(this.tradersId));
      }
    });
    this.autoSwipeInterval = setInterval(() => {
      this.nextImage();
    }, 3000);
  }

  getTradersCategory(categoryId: number): void {
    this.loading = true;
    const cachedCategoryId = localStorage.getItem('categoryId');
    const cachedData = localStorage.getItem('tradersList');
  
    // Check if cached data is being used
    if (cachedCategoryId && cachedData && parseInt(cachedCategoryId) === categoryId) {
      console.log('Using cached data:', cachedData); // Add this for debugging
      this.tradersList = JSON.parse(cachedData);
      this.loading = false;
      this.dataLoaded = true;
      this.loadPage(1);
    } else {
      this.tradersService.getTradersBySpecialization(categoryId).subscribe(
        (data: any) => {
          this.displayedTradersList = data.traders;
          console.log('Traders Data:', this.displayedTradersList); // Check if data is correct
          // Log the response to see what is being returned
          console.log('Fetched data from API:', data);
          
          if (data && data.body && data.body.length > 0) {
            this.tradersList = data.body;
            localStorage.setItem('tradersList', JSON.stringify(this.tradersList));
            localStorage.setItem('categoryId', categoryId.toString());
            this.loading = false;
            this.dataLoaded = true;
            this.loadPage(1);
          } else {
            // Handle case where no data is returned
            this.errorMessage = 'No traders found for the selected category.';
            this.loading = false;
            this.showErrorDialog(this.errorMessage);
          }
        },
        (error: any) => {
          console.error('Error fetching traders services by category:', error);
          this.errorMessage = 'Error fetching traders services by category. Please try again later.';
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
      const endIndex = Math.min(page * this.pageSize, this.tradersList.length);
      const pageData = this.tradersList.slice(startIndex, endIndex);
      
      if (page === 1) {
        this.displayedTradersList = pageData;
      } else {
        this.displayedTradersList = [...this.displayedTradersList, ...pageData];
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
  
  navigateToTraderDetails(trader: any): void {
    this.tradersService.setSelectedTrader(trader); // Set the selected trader in the service
    this.router.navigate(['/traders-details']); // Navigate to the trader details page
   this.loading = true;
  }
}
