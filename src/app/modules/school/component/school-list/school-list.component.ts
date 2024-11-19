import { Component, Input, OnInit, OnDestroy, ViewChild, TemplateRef, ChangeDetectorRef } from '@angular/core';
import { SchoolService } from '../../service/school.service';
import { ActivatedRoute, Router } from '@angular/router';
import { Subscription } from 'rxjs';
import { MatDialog } from '@angular/material/dialog';
import { CommonModule } from '@angular/common';

import { UserType,ApiResponse } from '../../school-interface';

@Component({
  selector: 'app-school-list',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './school-list.component.html',
  styleUrl: './school-list.component.css'
})

export class SchoolListComponent implements OnInit, OnDestroy {
  schoolList: UserType[] = [];
  displayedSchoolList: UserType[] = [];
  schoolId: number | undefined;
  isShaking: boolean = false;
  loading: boolean = true;
  dataLoaded: boolean = false;
  private routeSubscription!: Subscription;

  currentPage = 1;
  pageSize = 10; 
  totalPages = 3; 

  @ViewChild('errorDialog') errorDialog!: TemplateRef<string>;
  errorMessage: string = '';

  @Input() images: { url: string }[] = [
    { url: 'https://dwgyu36up6iuz.cloudfront.net/heru80fdn/image/upload/c_fill,d_placeholder_architecturaldigest.png,fl_progressive,g_face,h_1080,q_80,w_1920/v1511988618/architecturaldigest_Most-Beautiful-Public-High-Schools-in-America.jpg?mbid=social_retweet' },
    { url: 'https://dwgyu36up6iuz.cloudfront.net/heru80fdn/image/upload/c_fill,d_placeholder_architecturaldigest.png,fl_progressive,g_face,h_1080,q_80,w_1920/v1511988618/architecturaldigest_Most-Beautiful-Public-High-Schools-in-America.jpg?mbid=social_retweet' },
    { url: 'https://dwgyu36up6iuz.cloudfront.net/heru80fdn/image/upload/c_fill,d_placeholder_architecturaldigest.png,fl_progressive,g_face,h_1080,q_80,w_1920/v1511988618/architecturaldigest_Most-Beautiful-Public-High-Schools-in-America.jpg?mbid=social_retweet' }
  ];

  currentIndex = 0;
  autoSwipeInterval: number | undefined;
  loadedPages: Set<number> = new Set();
  specializationId: number = 1;
  
  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private schoolService: SchoolService,
    private cdr: ChangeDetectorRef,
    public dialog: MatDialog
  ) {}
  
   /** Initializes the component and loads initial school data. */
  ngOnInit(): void {
    this.loading=true;
   this.loadSchoolInfo(1);
  }

    /**
   * Loads school information from the server or local storage.
   * @param specializationId - The ID of the specialization to filter the schools.
   */
  loadSchoolInfo(specializationId: number): void {
    const cachedSchool = localStorage.getItem('schoolInfo');
    if (cachedSchool) {
      // If data is available in local storage, use it and hide the spinner
      this.schoolList = JSON.parse(cachedSchool);
      this.displayedSchoolList = this.schoolList.slice(0, this.pageSize); 
      this.loading = false;
      this.dataLoaded = true; 
    } else {
      // If no data in local storage, fetch from the server
      this.schoolService.getSchoolInfo(specializationId).subscribe(
        (response: ApiResponse) => {
          console.log('School Information:', response);
          this.schoolList = response.body || response;
          this.displayedSchoolList = this.schoolList.slice(0, this.pageSize); 
          localStorage.setItem('schoolInfo', JSON.stringify(this.schoolList)); 
          this.loading = false; 
          this.dataLoaded = true; 
        },
        (error) => {
          console.error('Error fetching school information:', error);
          this.errorMessage = 'Error loading school data';
          this.loading = false; // Stop loading spinner in case of error
          this.showErrorDialog(this.errorMessage); 
        }
      );
    }
  }
  
   /** Cleans up resources on component destruction. */
  ngOnDestroy(): void {
    if (this.autoSwipeInterval) {
      clearInterval(this.autoSwipeInterval);
    }
    if (this.routeSubscription) {
      this.routeSubscription.unsubscribe();
    }
    window.removeEventListener('scroll', this.scrollHandler.bind(this));
  }

    /**
   * Navigates to a specific image in the list.
   * @param index - Index of the image to navigate to.
   */
  goToImage(index: number) {
    this.currentIndex = index;
  }

   /** Moves to the next image in the list.*/
  nextImage() {
    this.currentIndex = (this.currentIndex + 1) % this.images.length;
  }

   /** Moves to the previous image in the list. */
  prevImage() {
    this.currentIndex = (this.currentIndex - 1 + this.images.length) % this.images.length;
  }

    /**
   * Loads a page of school data for pagination.
   * @param page - The page number to load.
   */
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
  
   /** Scroll event handler for loading more data when reaching the bottom.*/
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
   * Opens a WhatsApp chat with the specified number.
   * @param whatsappNumber - The WhatsApp number to chat with.
   */
  openWhatsAppChat(whatsappNumber: string): void {
    const whatsappUrl = `https://wa.me/${whatsappNumber}`;
    window.open(whatsappUrl, '_blank');
  }

   /**
   * Initiates a phone call to the specified contact number.
   * @param contactNumber - The phone number to call.
   */
  makePhoneCall(contactNumber: string): void {
    const phoneUrl = `tel:${contactNumber}`;
    window.location.href = phoneUrl;
  }

    /**
   * Displays an error dialog with a specified message.
   * @param errorMessage - The message to display in the dialog.
   */
  showErrorDialog(errorMessage: string): void {
    this.dialog.open(this.errorDialog, {
      data: { message: errorMessage },
    });
  }

   /** Closes the currently open error dialog. */
  closeErrorDialog(): void {
    this.dialog.closeAll();
  }

    /**
   * Checks if the current day is a weekday.
   * @param day - The day to check (e.g., 'Monday').
   * @returns True if it's a weekday, false otherwise.
   */
  isWeekday(day: string): boolean {
    const date = new Date();
    const dayOfWeek = date.getDay();
    const daysOfWeek = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
    const today = daysOfWeek[dayOfWeek];
    return today !== 'Sunday';
  }

   /**
   * Navigates to the map view with the specified address.
   * @param address - The address to navigate to on the map.
   */
  onGetDirection(address: string): void {
    this.router.navigate(['/map-view'], { queryParams: { address } });
    if (!address) {
      console.error('Address is not available');
      return;
    }
  }
   /**
   * Adds a shaking animation effect on mouse over.
   */
  onMouseOver() {
    this.isShaking = true;
  }


  /** Removes the shaking animation effect on mouse out.*/
  onMouseOut() {
    this.isShaking = false;
  }

   /**
   * Navigates to school details page for the selected school.
   * @param school - The selected school to navigate to.
   */
  navigateToSchoolDetails(school: UserType): void {
    this.schoolService.setSelectedSchool(school); // Set the selected trader in the service
    this.router.navigate(['/school-details']); // Navigate to the trader details page
  }


  /**
   * Truncates the address to a specified word limit.
   * @param address - The address string to truncate.
   * @param wordLimit - The word limit for truncation.
   * @returns Truncated address string.
   */
  truncateAddress(address: string, wordLimit: number): string {
    const words = address.split(' ');
    if (words.length > wordLimit) {
      return words.slice(0, wordLimit).join(' ') + '...';
    }
    return address;
  }
  
  
}