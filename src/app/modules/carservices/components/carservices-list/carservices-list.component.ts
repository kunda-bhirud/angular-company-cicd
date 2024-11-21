import { Component, Input, OnInit, OnDestroy, ViewChild, TemplateRef, ChangeDetectorRef } from '@angular/core';
import { CarServicesService } from '../../services/carservices.service';
import { ActivatedRoute, Router } from '@angular/router';
import { Subscription } from 'rxjs';
import { MatDialog } from '@angular/material/dialog';
import { CommonModule } from '@angular/common';

import { UserType,ApiResponse } from '../../carservice-interface';

@Component({
  selector: 'app-carservices-list',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './carservices-list.component.html',
  styleUrl: './carservices-list.component.css'
})
export class CarservicesListComponent implements OnInit, OnDestroy {
  carservicesList: UserType[] = [];
  displayedCarservicesList: UserType[] = [];
  carservicesId: number | undefined;
  isShaking: boolean = false;
  loading: boolean = true;
  dataLoaded: boolean = false;

  private routeSubscription!: Subscription;
  currentPage = 1;
  pageSize = 10; // Number of items to load per page
  totalPages = 3; // Total number of pages based on data length
  @ViewChild('errorDialog') errorDialog!: TemplateRef<string>;
  errorMessage: string = '';
  @Input() images: { url: string }[] = [
    { url: 'https://dwgyu36up6iuz.cloudfront.net/heru80fdn/image/upload/c_fill,d_placeholder_architecturaldigest.png,fl_progressive,g_face,h_1080,q_80,w_1920/v1511988618/architecturaldigest_Most-Beautiful-Public-High-Schools-in-America.jpg?mbid=social_retweet' },
    { url: 'https://dwgyu36up6iuz.cloudfront.net/heru80fdn/image/upload/c_fill,d_placeholder_architecturaldigest.png,fl_progressive,g_face,h_1080,q_80,w_1920/v1511988618/architecturaldigest_Most-Beautiful-Public-High-Schools-in-America.jpg?mbid=social_retweet' },
    { url: 'https://dwgyu36up6iuz.cloudfront.net/heru80fdn/image/upload/c_fill,d_placeholder_architecturaldigest.png,fl_progressive,g_face,h_1080,q_80,w_1920/v1511988618/architecturaldigest_Most-Beautiful-Public-High-Schools-in-America.jpg?mbid=social_retweet' }
  ];
  currentIndex = 0;
  autoScrollInterval: number | undefined;
  loadedPages: Set<number> = new Set();
  specializationId: number = 1;
  
  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private carservicesService: CarServicesService,
    private cdr: ChangeDetectorRef,
    public dialog: MatDialog
  ) {}
  
   /**
   * Initializes the component by loading car service information and starting auto-scrolling.
   */
  ngOnInit(): void {
    this.loading = true; // Show the spinner initially
    const subSpecializationId = 0; // You can change this to the appropriate value as needed
    this.loadCarservicesInfo(1, subSpecializationId);
    this.startAutoScroll();
  }
  

  /**
   * Loads car services information from either the cache or the service.
   * @param specializationId - The ID of the specialization.
   * @param subSpecializationId - The ID of the sub-specialization.
   */
  loadCarservicesInfo(specializationId: number, subSpecializationId: number): void {
    const cachedCarservices = localStorage.getItem('carservicesInfo');
    if (cachedCarservices) {
        this.carservicesList = JSON.parse(cachedCarservices);
        this.displayedCarservicesList = this.carservicesList.slice(0, this.pageSize);
        this.loading = false;
        this.dataLoaded = true;
    } else {
        this.carservicesService.getCarServicesInfo(specializationId, subSpecializationId).subscribe(
            (response: ApiResponse) => { // Use ApiResponse type for the response
                console.log('Carservices Information:', response);
                this.carservicesList = response.body as UserType[];
                this.displayedCarservicesList = this.carservicesList.slice(0, this.pageSize);
                localStorage.setItem('carservicesInfo', JSON.stringify(this.carservicesList));
                this.loading = false;
                this.dataLoaded = true;
            },
            (error) => {
                console.error('Error fetching carservices information:', error);
                this.errorMessage = 'Error loading carservices data';
                this.loading = false;
                this.showErrorDialog(this.errorMessage);
            }
        );
    }
  }


  /**
   * Loads car services information from either the cache or the service.
   * @param specializationId - The ID of the specialization.
   * @param subSpecializationId - The ID of the sub-specialization.
   */
ngOnDestroy(): void {
    this.clearAutoScroll();
}

  /**
   * Starts automatic scrolling of the image carousel.
   */
startAutoScroll(): void {
    this.autoScrollInterval = setInterval(() => {
      this.nextImage();
    }, 3000); // Change image every 3 seconds
}

 /**
   * Stops automatic scrolling of the image carousel.
   */
clearAutoScroll(): void {
    if (this.autoScrollInterval) {
      clearInterval(this.autoScrollInterval);
    }
}

 /**
   * Manually sets the image index and resumes auto-scrolling.
   * @param index - The index of the image to display.
   */
goToImage(index: number) {
    this.clearAutoScroll();
    this.currentIndex = index;
    this.startAutoScroll();
}

  /**
   * Moves to the next image in the carousel.
   */
nextImage() {
    this.currentIndex = (this.currentIndex + 1) % this.images.length;
}

 /**
   * Moves to the previous image in the carousel.
   */
prevImage() {
    this.currentIndex = (this.currentIndex - 1 + this.images.length) % this.images.length;
}

  /**
   * Loads a specific page of data based on pagination settings.
   * @param page - The page number to load.
   */
loadPage(page: number): void {
    if (page <= this.totalPages && !this.loadedPages.has(page)) {
      this.loading = true; 
      const startIndex = (page - 1) * this.pageSize;
      const endIndex = Math.min(page * this.pageSize, this.carservicesList.length);
      const pageData = this.carservicesList.slice(startIndex, endIndex);
  
      if (page === 1) {
        this.displayedCarservicesList = pageData;
      } else {
        this.displayedCarservicesList = [...this.displayedCarservicesList, ...pageData];
      }
  
      this.loadedPages.add(page);
      this.loading = false; 
    }
}
  
  /**
   * Checks if scrolling is close to the bottom and loads more data if available.
   */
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

 /**
   * Checks if the current day is a weekday.
   * @param day - The name of the day to check.
   * @returns True if it's a weekday, otherwise false.
   */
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

/**
 * Navigates to the car services details page with the selected car service information.
 * @param id - The ID of the car service to display details for.
 */
navigateToCarservicesDetails(carservices: UserType): void {
    this.carservicesService.setSelectedCarServices(carservices);
    this.router.navigate(['/carservices-details']);
}

/**  Shortens the address text to a specified word limit */
truncateAddress(address: string, wordLimit: number): string {
  const words = address.split(' ');
  return words.length > wordLimit ? words.slice(0, wordLimit).join(' ') + '...' : address;
}
}
