import { Component, Input, OnInit, OnDestroy, ViewChild, TemplateRef, ChangeDetectorRef } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { Subscription } from 'rxjs';
import { MatDialog } from '@angular/material/dialog';
import { CommonModule } from '@angular/common';

import { BikeService } from '../../Services/bike.service';
import { IBikeUser, IApiResponse } from '../../bike-interfaces';


/**
 * Component representing the Bike Home page.
 * @class BikeHomeComponent
 */
@Component({
  selector: 'app-bike-list',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './bike-list.component.html',
  styleUrls: ['./bike-list.component.css']
})

export class BikeListComponent implements OnInit, OnDestroy {
  bikeList: IBikeUser[] = [];
  displayedBikeList: IBikeUser[] = []; 
  bikeId: string | null = null; 
  isShaking: boolean = false;
  loading: boolean = true;
  dataLoaded: boolean = false;
  private routeSubscription!: Subscription;
  currentPage = 1;
  pageSize = 10; 
  totalPages = 2; 
  @ViewChild('errorDialog') errorDialog!: TemplateRef<string>;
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
    private bikeService: BikeService, // Update the service
    private cdr: ChangeDetectorRef,
    public dialog: MatDialog
  ) {}

    /**
   * Angular lifecycle hook that is called after data-bound properties are initialized.
   * It triggers the bike data retrieval.
   */
  ngOnInit(): void {
    this.routeSubscription = this.route.paramMap.subscribe((params) => {
      this.bikeId = params.get('specialization_id');
      this.currentPage = 1;
      this.bikeList= [];
      this.loadedPages.clear();
      if (this.bikeId) {
        this.getBikeCategory(parseInt(this.bikeId));
      } 
    });
    this.autoSwipeInterval = setInterval(() => {
      this.nextImage();
    }, 3000);
   }

  
  
  getBikeCategory(categoryId: number): void {
    this.loading = true;
    const cachedCategoryId = localStorage.getItem('categoryId');
    const cachedData = localStorage.getItem('bikeList');
    if (cachedCategoryId && cachedData && parseInt(cachedCategoryId) === categoryId) {
      console.log('Using cached data:', cachedData);
      this.bikeList = JSON.parse(cachedData);
      this.loading = false;
      this.dataLoaded = true;
      this.loadPage(1);
    } else {
      this.bikeService.getBikeBySpecialization(categoryId).subscribe(
        (data: IApiResponse) => {
          if (data && data.body && data.body.length > 0) {
            this.bikeList = data.body;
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
        (error: IApiResponse) => {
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
      const endIndex = Math.min(page * this.pageSize, this.bikeList.length);
      const pageData = this.bikeList.slice(startIndex, endIndex);
      
      if (page === 1) {
        this.displayedBikeList = pageData;
      } else {
        this.displayedBikeList = [...this.displayedBikeList, ...pageData];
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
  
  navigateToBikeDetails(bike: IBikeUser): void {

    this.bikeService.setSelectedBike(bike);
   this.router.navigate(['/bike-details']);
    this.loading = true;
  }
 
}


