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
  isShaking = false;
  loading = true;
  dataLoaded = false;
  private routeSubscription!: Subscription;
currentIndexes: Record<number, number> = {};

  currentPage = 1;
  pageSize = 10; 
  totalPages = 3; 

  @ViewChild('errorDialog') errorDialog!: TemplateRef<string>;
  errorMessage = '';

 fallbackImages: { url: string }[] = [
    { url: 'https://dwgyu36up6iuz.cloudfront.net/heru80fdn/image/upload/c_fill,d_placeholder_architecturaldigest.png,fl_progressive,g_face,h_1080,q_80,w_1920/v1511988618/architecturaldigest_Most-Beautiful-Public-High-Schools-in-America.jpg?mbid=social_retweet' },
    { url: 'https://images.unsplash.com/photo-1495727034151-8fdc73e332a8?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTh8fHNjaG9vbHxlbnwwfHwwfHx8MA%3D%3D' },
    { url: 'https://plus.unsplash.com/premium_photo-1681297117877-00d5ee51c156?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NXx8c2Nob29sJTIwY2xhc3Nyb29tc3xlbnwwfHwwfHx8MA%3D%3D' }
  ];

  
  autoSwipeInterval: number | undefined;
  loadedPages = new Set<number>();
    
  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private schoolService: SchoolService,
    private cdr: ChangeDetectorRef,
    public dialog: MatDialog
  ) {}
  
   /** Initializes the component and loads initial school data. */
 ngOnInit(): void {
  this.loading = true;

  this.routeSubscription = this.route.paramMap.subscribe(params => {
    const id = Number(params.get('id'));
    if (id) {
      this.schoolList = [];
      this.displayedSchoolList = [];
      this.loadedPages.clear();
      this.currentPage = 1;
      this.loadSchoolInfo(id);
    }
  });

  // Auto rotate images every 3 seconds
  this.autoSwipeInterval = window.setInterval(() => {
    this.displayedSchoolList.forEach(school => this.nextImage(school));
  }, 3000);
}
onImageClick(school: UserType, event: MouseEvent): void {
  event.preventDefault();
  event.stopPropagation(); // ⛔ stops parent navigation
  this.nextImage(school);
}

onDotClick(school: UserType, index: number, event: MouseEvent): void {
  event.stopPropagation(); // ⛔ prevent routing
  this.goToImage(school, index);
}

ngOnDestroy(): void {
  if (this.autoSwipeInterval) {
    clearInterval(this.autoSwipeInterval);
  }
  if (this.routeSubscription) {
    this.routeSubscription.unsubscribe();
  }
}


getSchoolImages(school: UserType): string[] {
  if (this.currentIndexes[school.id] === undefined) {
    this.currentIndexes[school.id] = 0;
  }

  const apiImages: string[] = [school.image1, school.image2, school.image3]
    .filter((img): img is string => typeof img === 'string' && img.length > 0);

  return apiImages.length
    ? [...apiImages] // NEW array → Angular detects change
    : this.fallbackImages.map(img => img.url);
}



    /**
   * Loads school information from the server or local storage.
   * @param specializationId - The ID of the specialization to filter the schools.
   */
loadSchoolInfo(specializationId: number): void {
  const cacheKey = `schoolInfo_${specializationId}`;
  const cachedSchool = localStorage.getItem(cacheKey);

  if (cachedSchool) {
    this.schoolList = JSON.parse(cachedSchool);
    this.displayedSchoolList = this.schoolList.slice(0, this.pageSize);
    this.loading = false;
    this.dataLoaded = true;
    return;
  }

  this.schoolService.getSchoolInfo(specializationId).subscribe(
    (response: ApiResponse) => {
      this.schoolList = response.body || response;
      this.displayedSchoolList = this.schoolList.slice(0, this.pageSize);
      localStorage.setItem(cacheKey, JSON.stringify(this.schoolList));
      this.loading = false;
      this.dataLoaded = true;
    },
    () => {
      this.loading = false;
      this.showErrorDialog('Error loading school data');
    }
  );
}

  
   /** Cleans up resources on component destruction. */
 

    /**
   * Navigates to a specific image in the list.
   * @param index - Index of the image to navigate to.
   */
nextImage(school: UserType) {
  const images = this.getSchoolImages(school);
  this.currentIndexes[school.id] =
    ((this.currentIndexes[school.id] ?? 0) + 1) % images.length;
}

goToImage(school: UserType, index: number) {
  this.currentIndexes[school.id] = index;
  this.cdr.detectChanges();
}


prevImage(school: UserType) {
  const images = this.getSchoolImages(school);
  const id = school.id;

  this.currentIndexes[id] =
    ((this.currentIndexes[id] ?? 0) - 1 + images.length) % images.length;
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
getFallbackImage(event: Event, index: number) {
  const target = event.target as HTMLImageElement;
  target.src = this.fallbackImages[index % this.fallbackImages.length].url;
}

   /**
   * Navigates to school details page for the selected school.
   * @param school - The selected school to navigate to.
   */
navigateToSchoolDetails(school: UserType) {
  localStorage.setItem('selectedSchool', JSON.stringify(school));
  this.router.navigate(['/school-details', school.id]);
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