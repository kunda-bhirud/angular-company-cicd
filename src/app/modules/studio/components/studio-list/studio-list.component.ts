import { Component, Input, OnInit, OnDestroy, ViewChild, TemplateRef, ChangeDetectorRef } from '@angular/core';
import { StudioService } from '../../services/studio.service'; // Service for fetching studio data
import { ActivatedRoute, Router } from '@angular/router';
import { Subscription } from 'rxjs';
import { MatDialog } from '@angular/material/dialog';
import { CommonModule } from '@angular/common';
import { UserType, ApiResponse } from '../../studio-interface';

/**
 * StudioListComponent displays a list of studios and allows for pagination, error handling, and navigation.
 */
@Component({
  selector: "app-studio-list", // Component selector
  standalone: true,
  imports: [CommonModule],
  templateUrl: "./studio-list.component.html", // Path to component's template
  styleUrls: ["./studio-list.component.css"], // Path to component's CSS
})
export class StudioListComponent implements OnInit, OnDestroy {
  /** List of all studios */
  studioList: UserType[] = [];
  /** List of studios to be displayed */
  displayedStudioList: UserType[] = [];
  /** Holds the studio Id list */
  studioId: UserType[] = [];
  /** Boolean flag for animation effect */
  isShaking = false;
  /** Boolean flag indicating loading state */
  loading = true;
  /** Boolean flag indicating data loaded state */
  dataLoaded = false;
  private routeSubscription: Subscription | undefined;

  currentPage = 1;
  pageSize = 10; // Number of items to load per page
  totalPages = 3; // Total number of pages based on data length
imageIndexes: { [key: number]: number } = {};

  /** Template reference for the error dialog */
  @ViewChild("errorDialog") errorDialog: TemplateRef<string> | undefined;
  errorMessage = "";
fallbackImages: string[] = [
  'assets/studio5.jpg',
  'assets/studio2.jpg',
  'assets/studio3.jpg'
];

  /** Array of image objects to be used in carousel */
  @Input() images: { url: string }[] = [
    {
      url: "https://dwgyu36up6iuz.cloudfront.net/heru80fdn/image/upload/c_fill,d_placeholder_architecturaldigest.png,fl_progressive,g_face,h_1080,q_80,w_1920/v1511988618/architecturaldigest_Most-Beautiful-Public-High-Schools-in-America.jpg?mbid=social_retweet",
    },
    {
      url: "https://dwgyu36up6iuz.cloudfront.net/heru80fdn/image/upload/c_fill,d_placeholder_architecturaldigest.png,fl_progressive,g_face,h_1080,q_80,w_1920/v1511988618/architecturaldigest_Most-Beautiful-Public-High-Schools-in-America.jpg?mbid=social_retweet",
    },
    {
      url: "https://dwgyu36up6iuz.cloudfront.net/heru80fdn/image/upload/c_fill,d_placeholder_architecturaldigest.png,fl_progressive,g_face,h_1080,q_80,w_1920/v1511988618/architecturaldigest_Most-Beautiful-Public-High-Schools-in-America.jpg?mbid=social_retweet",
    },
  ];

 
  autoSwipeInterval: any;
  loadedPages = new Set<number>();
  specializationId = 1;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private studioService: StudioService,
    private cdr: ChangeDetectorRef,
    public dialog: MatDialog
  ) {}

  /**
   * Component initialization method.
   * Loads studio information when the component initializes.
   */
 ngOnInit(): void {
  this.loading = true;

  this.routeSubscription = this.route.paramMap.subscribe(params => {
    const id = Number(params.get('specialization_id'));
    this.specializationId = id;

    this.loadStudioinfo(id);

    // start auto slide
    if (this.autoSwipeInterval) {
      clearInterval(this.autoSwipeInterval);
    }

   this.autoSwipeInterval = setInterval(() => {
  this.displayedStudioList.forEach(studio => {
    const current = this.getCurrentIndex(studio.id);
    this.imageIndexes[studio.id] = (current + 1) % 3;
  });

  this.cdr.detectChanges();   // ⭐ IMPORTANT
}, 3000);

  });
}



  /**
   * Loads studio data based on specialization ID.
   * @param specializationId The ID of the specialization to load studio data for.
   */
 loadStudioinfo(specializationId: number) {
  this.loading = true;

  this.studioService.getStudioBySpecialization(specializationId).subscribe(
    (response: ApiResponse) => {
      this.studioList = response.body || response;
      this.displayedStudioList = this.studioList.slice(0, this.pageSize);

      // initialize image index
      this.studioList.forEach(studio => {
        this.imageIndexes[studio.id] = 0;
      });

      this.loading = false;
      this.dataLoaded = true;
    },
    (error) => {
      this.errorMessage = "Error loading studio data.";
      this.loading = false;
      this.showErrorDialog(this.errorMessage);
    }
  );
}

viewDetails(studio: UserType) {
 this.studioService.setSelectedStudio(studio);
localStorage.setItem('selectedStudio', JSON.stringify(studio));

}

  ngOnDestroy() {
    // Cleanup to clear intervals and subscriptions when component is destroyed
    if (this.autoSwipeInterval) {
      clearInterval(this.autoSwipeInterval);
    }
    if (this.routeSubscription) {
      this.routeSubscription.unsubscribe();
    }
    window.removeEventListener("scroll", this.scrollHandler.bind(this));
  }

  /**
   * Updates the carousel image index.
   * @param index The index of the image to show.
   */
goToImage(studioId: number, index: number, event?: Event) {
  event?.stopPropagation();

  this.imageIndexes[studioId] = index;

  this.cdr.detectChanges();   // ⭐ ADD THIS
}





getCurrentIndex(studioId: number): number {
  return this.imageIndexes[studioId] ?? 0;
}


  /**
   * Automatically swipes to the next image.
   */
  nextImage(studioId: number) {
  const current = this.getCurrentIndex(studioId);
  this.imageIndexes[studioId] = (current + 1) % 3;
}

  /**
   * Automatically swipes to the previous image.
   */
prevImage(studioId: number) {
  const current = this.getCurrentIndex(studioId);
  this.imageIndexes[studioId] =
    (current - 1 + this.fallbackImages.length) % this.fallbackImages.length;
}


  /**
   * Loads a specific page of the studio list.
   * @param page The page number to load.
   */
  loadPage(page: number) {
    if (page <= this.totalPages && !this.loadedPages.has(page)) {
      this.loading = true; // Show spinner when new page is loading
      const startIndex = (page - 1) * this.pageSize;
      const endIndex = Math.min(page * this.pageSize, this.studioList.length);
      const pageData = this.studioList.slice(startIndex, endIndex);

      if (page === 1) {
        this.displayedStudioList = pageData;
      } else {
        this.displayedStudioList = [...this.displayedStudioList, ...pageData];
      }

      this.loadedPages.add(page);
      // Stop spinner when page load is complete
      this.loading = false;
    }
  }
onImageError(event: any, index: number) {
  event.target.onerror = null;
  event.target.src = this.fallbackImages[index % this.fallbackImages.length];
}


  /**
   * Scroll handler to load more items when the user scrolls down.
   */
  scrollHandler() {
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
   * Opens a WhatsApp chat for a studio.
   * @param number The phone number to contact via WhatsApp.
   */
  openWhatsAppChat(number?: number) {
    if (number) {
      window.open(`https://wa.me/${number}`, "_blank");
    } else {
    }
  }

  /**
   * Makes a phone call to the specified number.
   * @param number The phone number to call.
   */
  makePhoneCall(number: number) {
    if (number) {
      window.open(`tel:${number}`, "_self");
    } else {
    }
  }

    // Method to check if the studio is closed on a weekday (other than Sunday)
    isWeekday(day: string): boolean {
      const date = new Date();
      const dayOfWeek = date.getDay();
      const daysOfWeek = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
      const today = daysOfWeek[dayOfWeek];
      return today !== 'Sunday';
    }

  /**
   * Shows an error dialog with a message.
   * @param errorMessage The error message to display.
   */
  showErrorDialog(errorMessage: string) {
    if (this.errorDialog) {
      // Open the dialog only if the template reference is defined
      this.dialog.open(this.errorDialog, {
        data: { message: errorMessage },
      });
    } else {
    }
  }

  /**
   * Closes the error dialog.
   */
  closeErrorDialog() {
    this.dialog.closeAll();
  }

  /**
   * Checks if the studio is open on a weekday (other than Sunday).
   * @param day The day to check.
   * @returns A boolean indicating if the studio is open.
   */
  isStudioOpen(day: string): boolean {
    return day !== "Sunday";
  }
  
  /**
 * Navigates to the map view for directions with the given address.
 * @param address The address for which the directions should be shown on the map view.
 */
onGetDirection(address: string) {
  this.router.navigate(['/map-view'], { queryParams: { address } });
}

/**
 * Navigates to the studio details page after setting the selected studio in the service.
 * @param studio The studio object to set as the selected studio and navigate to the details page.
 */
navigateToStudioDetails(studio: UserType){
  this.studioService.setSelectedStudio(studio); // Set the selected studio in the service
 this.router.navigate(['/studio-details', studio.id]);
// Navigate to the studio details page
}

/**
 * Truncates an address to the specified word limit and adds ellipsis ("...") if it's too long.
 * @param address The address string to be truncated.
 * @param wordLimit The maximum number of words to keep in the address before truncating.
 * @returns The truncated address with ellipsis if necessary.
 */
truncateAddress(address: string, wordLimit: number): string {
  const words = address.split(' ');
  if (words.length > wordLimit) {
    return words.slice(0, wordLimit).join(' ') + '...';
  }
  return address;
}
}