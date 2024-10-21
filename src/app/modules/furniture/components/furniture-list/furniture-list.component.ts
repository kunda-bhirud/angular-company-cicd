import { Component, Input, OnInit, OnDestroy, ViewChild, TemplateRef, ChangeDetectorRef } from '@angular/core';
import { FurnitureService } from '../../services/furniture.service'; // Updated service import
import { ActivatedRoute, Router } from '@angular/router';
import { Subscription } from 'rxjs';
import { MatDialog } from '@angular/material/dialog';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-furniture-list', // Updated component selector
  standalone: true,
  imports: [CommonModule],
  templateUrl: './furniture-list.component.html', // Updated template URL
  styleUrl: './furniture-list.component.css' // Updated style URL
})
export class FurnitureListComponent implements OnInit, OnDestroy { // Updated class name
  furnitureList: any[] = []; // Updated variable name
  displayedFurnitureList: any[] = []; // Updated variable name
  furnitureId: any; // Updated variable name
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
  autoScrollInterval: any;
  loadedPages: Set<number> = new Set();
  specializationId: number = 1;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private furnitureService: FurnitureService, // Updated service reference
    private cdr: ChangeDetectorRef,
    public dialog: MatDialog
  ) {}

  ngOnInit(): void {
    this.loading = true; // Show the spinner initially
    const subSpecializationId = 0; // You can change this to the appropriate value as needed
    this.loadFurnitureInfo(1, subSpecializationId); // Updated method name
    this.startAutoScroll();
  }

  loadFurnitureInfo(specializationId: number, subSpecializationId: number): void { // Updated method name
    const cachedFurniture = localStorage.getItem('furnitureInfo'); // Updated local storage key
    if (cachedFurniture) {
      // If data is available in local storage, use it and hide the spinner
      this.furnitureList = JSON.parse(cachedFurniture); // Updated variable name
      this.displayedFurnitureList = this.furnitureList.slice(0, this.pageSize); // Updated variable name
      this.loading = false; // Stop the spinner since the data is already available
      this.dataLoaded = true;
    } else {
      // If no data in local storage, fetch from the server
      this.furnitureService.getFurnitureInfo(specializationId, subSpecializationId).subscribe( // Updated service method
        (response: any) => {
          console.log('Furniture Information:', response); // Updated log message
          this.furnitureList = response.body || response; // Updated variable name
          this.displayedFurnitureList = this.furnitureList.slice(0, this.pageSize); // Updated variable name
          localStorage.setItem('furnitureInfo', JSON.stringify(this.furnitureList)); // Updated local storage key
          this.loading = false; // Stop the spinner after data is fetched
          this.dataLoaded = true;
        },
        (error) => {
          console.error('Error fetching furniture information:', error); // Updated log message
          this.errorMessage = 'Error loading furniture data'; // Updated error message
          this.loading = false; // Stop the spinner in case of error
          this.showErrorDialog(this.errorMessage); // Show error dialog
        }
      );
    }
  }

  ngOnDestroy(): void {
    this.clearAutoScroll();
  }

  startAutoScroll(): void {
    this.autoScrollInterval = setInterval(() => {
      this.nextImage();
    }, 3000); // Change image every 3 seconds
  }

  clearAutoScroll(): void {
    if (this.autoScrollInterval) {
      clearInterval(this.autoScrollInterval);
    }
  }

  goToImage(index: number) {
    this.clearAutoScroll(); // Clear interval to prevent interference
    this.currentIndex = index;
    this.startAutoScroll(); // Restart interval after manual change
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
      const endIndex = Math.min(page * this.pageSize, this.furnitureList.length); // Updated variable name
      const pageData = this.furnitureList.slice(startIndex, endIndex); // Updated variable name

      if (page === 1) {
        this.displayedFurnitureList = pageData; // Updated variable name
      } else {
        this.displayedFurnitureList = [...this.displayedFurnitureList, ...pageData]; // Updated variable name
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
      data: {message: errorMessage },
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
    this.router.navigate(['/map-view'], {queryParams: {address }});
  }

  onMouseOver() {
    this.isShaking = true;
  }

  onMouseOut() {
    this.isShaking = false;
  }

  // navigateToFurniture(specializationId: number) { // Updated method name
  //   if (typeof specializationId === 'number' && specializationId > 0) {
  //     console.log('Navigating to furniture-details with ID:', specializationId); // Updated log message
  //     this.router.navigate(['/furniture-details', specializationId]); // Updated route
  //   } else {
  //     console.error('Invalid specializationId:', specializationId);
  //   }
  // }

  truncateAddress(address: string, wordLimit: number): string {
    const words = address.split(' ');
    if (words.length > wordLimit) {
      return words.slice(0, wordLimit).join(' ') + '...';
    }
    return address;
  }
  navigateToFurniture(furniture: any): void {
    this.furnitureService.setSelectedFurniture(furniture); // Set the selected trader in the service
    this.router.navigate(['/furniture-details']); // Navigate to the trader details page
   this.loading = true;
  }
}
