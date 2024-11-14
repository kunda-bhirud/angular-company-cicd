import { Component, Input, OnInit, OnDestroy, ViewChild, TemplateRef, ChangeDetectorRef } from '@angular/core';
import { SanitaryService } from '../../services/sanitary.service';
import { ActivatedRoute, Router } from '@angular/router';
import { Subscription } from 'rxjs';
import { MatDialog } from '@angular/material/dialog';
import { CommonModule } from '@angular/common';

import { UserType,ApiResponse } from '../../sanitary-interface';

@Component({
  selector: 'app-sanitary-list',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './sanitary-list.component.html',
  styleUrl: './sanitary-list.component.css'
})
export class SanitaryListComponent implements OnInit, OnDestroy {
  sanitaryList: UserType[] = [];
  displayedSanitaryList: UserType[] = [];
  sanitaryId:  number | undefined;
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
    private sanitaryService: SanitaryService,
    private cdr: ChangeDetectorRef,
    public dialog: MatDialog
  ) {}
  
  /** Initializes the component, loads sanitary information, and starts the image auto-scrolling. */
  ngOnInit(): void {
    this.loading = true; // Show the spinner initially
    const subSpecializationId = 0; // You can change this to the appropriate value as needed
    this.loadSanitaryInfo(1, subSpecializationId);
    this.startAutoScroll();
}

    /**
   * Loads sanitary information either from local storage or from the server.
   * @param specializationId - The specialization ID to filter the sanitary information.
   * @param subSpecializationId - The sub-specialization ID to further filter the sanitary information.
   */
  loadSanitaryInfo(specializationId: number, subSpecializationId: number): void {
    const cachedSanitary = localStorage.getItem('sanitaryInfo');
    if (cachedSanitary) {
        // If data is available in local storage, use it and hide the spinner
        this.sanitaryList = JSON.parse(cachedSanitary)as UserType [];
        this.displayedSanitaryList = this.sanitaryList.slice(0, this.pageSize);
        this.loading = false; // Stop the spinner since the data is already available
        this.dataLoaded = true;
    } else {
        // If no data in local storage, fetch from the server
        this.sanitaryService.getSanitaryInfo(specializationId, subSpecializationId).subscribe(
            (response) => {
                console.log('Sanitary Information:', response);
                this.sanitaryList = response.body || response ;
                this.displayedSanitaryList = this.sanitaryList.slice(0, this.pageSize);
                localStorage.setItem('sanitaryInfo', JSON.stringify(this.sanitaryList));
                this.loading = false; // Stop the spinner after data is fetched
                this.dataLoaded = true;
            },
            (error) => {
                console.error('Error fetching sanitary information:', error);
                this.errorMessage = 'Error loading sanitary data';
                this.loading = false; // Stop the spinner in case of error
                this.showErrorDialog(this.errorMessage); // Show error dialog
            }
        );
    }
}

  /** Clears the auto-scroll interval when the component is destroyed. */
   ngOnDestroy(): void {
    this.clearAutoScroll();
  }

   /** Starts the auto-scrolling of images every 3 seconds. */
  startAutoScroll(): void {
    this.autoScrollInterval = setInterval(() => {
      this.nextImage();
    }, 3000); // Change image every 3 seconds
  }

    /** Clears the auto-scroll interval. */
  clearAutoScroll(): void {
    if (this.autoScrollInterval) {
      clearInterval(this.autoScrollInterval);
    }
  }

    /**
   * Navigates to a specific image index.
   * @param index - The index of the image to navigate to.
   */
  goToImage(index: number) {
    this.clearAutoScroll(); // Clear interval to prevent interference
    this.currentIndex = index;
    this.startAutoScroll(); // Restart interval after manual change
  }

   /** Shows the next image in the carousel. */
  nextImage() {
    this.currentIndex = (this.currentIndex + 1) % this.images.length;
  }

   /** Shows the previous image in the carousel.*/
  prevImage() {
    this.currentIndex = (this.currentIndex - 1 + this.images.length) % this.images.length;
  }

   /**
   * Loads a specific page of sanitary information.
   * @param page - The page number to load.
   */
  loadPage(page: number): void {
    if (page <= this.totalPages && !this.loadedPages.has(page)) {
      this.loading = true; // Show spinner when new page is loading
      const startIndex = (page - 1) * this.pageSize;
      const endIndex = Math.min(page * this.pageSize, this.sanitaryList.length);
      const pageData = this.sanitaryList.slice(startIndex, endIndex);
  
      if (page === 1) {
        this.displayedSanitaryList = pageData;
      }else {
        this.displayedSanitaryList = [...this.displayedSanitaryList, ...pageData];
      }
  
      this.loadedPages.add(page);
      this.loading = false; // Stop spinner when page load is complete
    }
  }
  
   /** Handles scrolling behavior to load new data when the user reaches the bottom of the page.*/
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

  /**
   * Opens a WhatsApp chat for the given phone number.
   * @param whatsappNumber - The phone number to open a WhatsApp chat with.
   */
  openWhatsAppChat(whatsappNumber: string): void {
    const whatsappUrl = `https://wa.me/${whatsappNumber}`;
    window.open(whatsappUrl, '_blank');
  }

   /**
   * Initiates a phone call to the given contact number.
   * @param contactNumber - The phone number to call.
   */
  makePhoneCall(contactNumber: string): void {
    const phoneUrl = `tel:${contactNumber}`;
    window.location.href = phoneUrl;
  }

  /**
   * Opens an error dialog with the specified error message.
   * @param errorMessage - The error message to display.
   */
  showErrorDialog(errorMessage: string): void {
    this.dialog.open(this.errorDialog, {
      data: {message: errorMessage },
    });
  }

   /** Closes the error dialog. */
  closeErrorDialog(): void {
    this.dialog.closeAll();
  }

   /**
   * Determines if the current day is a weekday (not Sunday).
   * @param day - The day to check.
   * @returns True if the day is a weekday, otherwise false.
   */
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
  navigateToSanitaryDetails(sanitary: any): void {
    this.sanitaryService.setSelectedSanitary(sanitary); // Set the selected trader in the service
    this.router.navigate(['/sanitary-details']); // Navigate to the trader details page
  }
  
  
  truncateAddress(address: string, wordLimit: number): string {
    const words = address.split(' ');
    if (words.length > wordLimit) {
      return words.slice(0, wordLimit).join(' ') + '...';
    }
    return address;
  }
}