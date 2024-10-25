import { Component, Input, OnInit, OnDestroy, ViewChild, TemplateRef, ChangeDetectorRef } from '@angular/core';
import { CourierServicesService } from '../../services/courier-service.service';
import { ActivatedRoute, Router } from '@angular/router';
import { Subscription } from 'rxjs';
import { MatDialog } from '@angular/material/dialog';
import { CommonModule } from '@angular/common';
import { CarServicesService } from 'src/app/modules/carservices/services/carservices.service';

@Component({
  selector: 'app-carservices-list',
  standalone: true,
  imports: [CommonModule],
   templateUrl: './courier-service-list.component.html',
  styleUrl: './courier-service-list.component.css'
})
export class CourierServiceListComponent implements OnInit, OnDestroy {
  
  // List of courier services and the currently displayed list based on pagination
  courierservicesList: any[] = [];
  displayedCarservicesList: any[] = [];
  
  // ID to keep track of selected courier service
  courierservicesId: any;

  // State variables for animations and loading indicators
  isShaking: boolean = false;
  loading: boolean = true;
  dataLoaded: boolean = false;

  // Subscription object to manage route changes
  private routeSubscription!: Subscription;

   // Pagination variables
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
  autoScrollInterval: any;
  loadedPages: Set<number> = new Set();
  specializationId: number = 1;
  
  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private CourierServicesService: CourierServicesService,
    private cdr: ChangeDetectorRef,
    public dialog: MatDialog
  ) {}
  
  // Lifecycle hook for initialization
  ngOnInit(): void {
    this.loading = true; // Show the spinner initially
    const subSpecializationId = 0; // Placeholder value for sub-specialization
    this.loadCarservicesInfo(1, subSpecializationId);
    this.startAutoScroll();  // Start auto-scrolling for the image carousel
  }
  
   // Load courier services information with optional caching
  loadCarservicesInfo(specializationId: number, subSpecializationId: number): void {
    const cachedCarservices = localStorage.getItem('carservicesInfo');
    if (cachedCarservices) 
      {
         // Use cached data if available
        this.courierservicesList = JSON.parse(cachedCarservices);
        this.displayedCarservicesList = this.courierservicesList.slice(0, this.pageSize);
        this.loading = false; 
        this.dataLoaded = true;
    } 
    else
    {
       // Fetch data from the server if not cached
        this.CourierServicesService.getCourierServicesInfo(specializationId, subSpecializationId).subscribe(
            (response: any) => {
                console.log('Courierservices Information:', response);
                this.courierservicesList = response.body || response;
                this.displayedCarservicesList = this.courierservicesList.slice(0, this.pageSize);
                localStorage.setItem('CourierservicesInfo', JSON.stringify(this.courierservicesList));
                this.loading = false; 
                this.dataLoaded = true;
            },
            (error: any) => {
                console.error('Error fetching carservices information:', error);
                this.errorMessage = 'Error loading carservices data';
                this.loading = false; 
                this.showErrorDialog(this.errorMessage);
            }
        );
    }
}

// Lifecycle hook for cleanup
ngOnDestroy(): void {
    this.clearAutoScroll();
}

// Start auto-scrolling for the image carousel
startAutoScroll(): void {
    this.autoScrollInterval = setInterval(() => {
      this.nextImage();
    }, 3000); // Change image every 3 seconds
}

// Clear auto-scrolling interval
clearAutoScroll(): void {
    if (this.autoScrollInterval) {
      clearInterval(this.autoScrollInterval);
    }
}
// Navigate to a specific image in the carousel
goToImage(index: number) {
    this.clearAutoScroll();
    this.currentIndex = index;
    this.startAutoScroll();
}

// Move to the next image in the carousel
nextImage() {
    this.currentIndex = (this.currentIndex + 1) % this.images.length;
}

// Move to the previous image in the carousel
prevImage() {
    this.currentIndex = (this.currentIndex - 1 + this.images.length) % this.images.length;
}

// Load the specified page for pagination
loadPage(page: number): void {
    if (page <= this.totalPages && !this.loadedPages.has(page)) {
      this.loading = true; 
      const startIndex = (page - 1) * this.pageSize;
      const endIndex = Math.min(page * this.pageSize, this.courierservicesList.length);
      const pageData = this.courierservicesList.slice(startIndex, endIndex);
  
      if (page === 1) {
        this.displayedCarservicesList = pageData;
      } else {
        this.displayedCarservicesList = [...this.displayedCarservicesList, ...pageData];
      }
  
      this.loadedPages.add(page);
      this.loading = false; 
    }
}

// Handle scroll events for infinite scrolling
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

// Open WhatsApp chat with the given phone number
openWhatsAppChat(whatsappNumber: string): void {
    const whatsappUrl = `https://wa.me/${whatsappNumber}`;
    window.open(whatsappUrl, '_blank');
}

// Make a phone call to the given contact number
makePhoneCall(contactNumber: string): void {
    const phoneUrl = `tel:${contactNumber}`;
    window.location.href = phoneUrl;
}

// Display an error dialog with the provided message
showErrorDialog(errorMessage: string): void {
    this.dialog.open(this.errorDialog, {
      data: { message: errorMessage },
    });
}

// Close any open error dialogs
closeErrorDialog(): void {
    this.dialog.closeAll();
}

// Check if the given day is a weekday
isWeekday(day: string): boolean {
    const date = new Date();
    const dayOfWeek = date.getDay();
    const daysOfWeek = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
    const today = daysOfWeek[dayOfWeek];
    return today !== 'Sunday';
}

// Navigate to a map view with the given address as a query parameter
onGetDirection(address: string): void {
    this.router.navigate(['/map-view'], { queryParams: { address } });
}

// Trigger shake animation on mouse hover
onMouseOver() {
    this.isShaking = true;
}

// Stop shake animation when the mouse leaves
onMouseOut() {
    this.isShaking = false;
}

// Navigate to the details page for the selected courier service
navigateToCarservicesDetails(courierservices: any): void {
    this.CourierServicesService.setSelectedCourierServices(courierservices);
    this.router.navigate(['/courierService-details']);
}

// Truncate the address string to the specified word limit
truncateAddress(address: string, wordLimit: number): string {
    const words = address.split(' ');
    if (words.length > wordLimit) {
      return words.slice(0, wordLimit).join(' ') + '...';
    }
    return address;
}
}
