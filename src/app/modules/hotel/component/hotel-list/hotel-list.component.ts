import { Component, Input, OnInit, OnDestroy, ViewChild, TemplateRef, ChangeDetectorRef } from '@angular/core';
import { HotelService } from '../../services/hotel.service';
import { ActivatedRoute, Router } from '@angular/router';
import { Subscription } from 'rxjs';
import { MatDialog } from '@angular/material/dialog';

import { UserType, ApiResponse } from '../../hotel-interface';

@Component({
  selector: 'app-hotel-list',
  templateUrl: './hotel-list.component.html',
  styleUrls: ['./hotel-list.component.css']
})

export class HotelListComponent implements OnInit, OnDestroy {
  holelList: UserType[] = [];
  displayedHotelList: UserType[] = []; 
  hotelId: string | null = null; 
  isShaking: boolean = false;
  loading: boolean = true;
  dataLoaded: boolean = false;
  private routeSubscription!: Subscription;
  currentPage = 1;
  pageSize = 10; 
  totalPages = 2; 
  @ViewChild('errorDialog') errorDialog!: TemplateRef<any>;
  errorMessage: string = '';
  @Input() images: { url: string }[] = [
    { url: 'https://s3bikeservicebucket.s3.us-east-1.amazonaws.com/bike_service_info/image1_1.jpg' },
    { url: 'https://s3bikeservicebucket.s3.us-east-1.amazonaws.com/bike_service_info/image2_1.jpg' },
    { url: 'https://s3bikeservicebucket.s3.us-east-1.amazonaws.com/bike_service_info/image3_1.jpg' }
  ];
  currentIndex = 0;
  autoSwipeInterval: number | undefined;
  loadedPages: Set<number> = new Set();
 
    /**
   * Initializes a new instance of the BikeHomeComponent.
   * @param bikeService Service to fetch bike data.
   * @param router Angular router for navigation.
   * @param cdr Change detector reference for manual change detection.
   * @param dialog Material dialog service for modal dialogs.
   */
  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private hotelservice : HotelService, // Update the service
    private cdr: ChangeDetectorRef,
    public dialog: MatDialog
  ) {}

    /**
   * Angular lifecycle hook that is called after data-bound properties are initialized.
   * It triggers the bike data retrieval.
   */
  ngOnInit(): void {
    this.routeSubscription = this.route.paramMap.subscribe((params) => {
      this.hotelId = params.get('specialization_id');
      this.currentPage = 1;
      this.holelList = [];
      this.loadedPages.clear();
      if (this.hotelId) {
        this.getBikeCategory(parseInt(this.hotelId));
      } 
    });
    this.autoSwipeInterval = setInterval(() => {
      this.nextImage();
    }, 3000);
   }

  
  
  getBikeCategory(categoryId: number): void {
    this.loading = true;
    const cachedCategoryId = localStorage.getItem('categoryId');
    const cachedData = localStorage.getItem('hotelList');
    if (cachedCategoryId && cachedData && parseInt(cachedCategoryId) === categoryId) {
      console.log('Using cached data:', cachedData);
      this.holelList = JSON.parse(cachedData);
      this.loading = false;
      this.dataLoaded = true;
      this.loadPage(1);
    } else {
      this.hotelservice.getHotelInfo(categoryId).subscribe(
        (data: ApiResponse) => {
          if (data && data.body && data.body.length > 0) {
            this.holelList = data.body;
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
        (error: ApiResponse) => {
          console.error('Error fetching bike services by category:', error);
          this.errorMessage = 'Error fetching bike services by category. Please try again later.';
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
      const endIndex = Math.min(page * this.pageSize, this.holelList.length);
      const pageData = this.holelList.slice(startIndex, endIndex);
      
      if (page === 1) {
        this.displayedHotelList = pageData;
      } else {
        this.displayedHotelList = [...this.displayedHotelList, ...pageData];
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
    const weekdays = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
    return weekdays.includes(day);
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
  navigateToHotelDetails(hotel: UserType): void {
    this.hotelservice.setSelectedHotel(hotel);
    this.router.navigate(['/hotel-details']);
    this.loading = true;
  }
  
 
}


