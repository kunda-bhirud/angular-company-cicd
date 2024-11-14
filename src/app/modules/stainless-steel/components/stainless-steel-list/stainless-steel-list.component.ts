import { Component, Input, OnInit, OnDestroy, ViewChild, TemplateRef, ChangeDetectorRef } from "@angular/core";
import { ActivatedRoute, Router } from "@angular/router";
import { Subscription } from "rxjs";
import { MatDialog } from "@angular/material/dialog";
import { CommonModule } from "@angular/common";
import { FormsModule } from "@angular/forms";
import { BehaviorSubject } from "rxjs";
import { StainlessSteelService } from "../../services/stainless-steel.service";
import { ApiResponse, UserType } from "../../stainless-steel-interface";

/**
 * Component for displaying stainless steel services and managing related actions.
 * @class StainlessSteelListComponent
 */
@Component({
  selector: "app-stainless-steel-list",
  standalone: true,
  imports: [CommonModule],
  templateUrl: "./stainless-steel-list.component.html",
  styleUrls: ["./stainless-steel-list.component.css"],
})
export class StainlessSteelListComponent implements OnInit, OnDestroy {
  /**
   * List of stainless steel services.
   * @type {ReadonlyArray<UserType>}
   */
  stainlessSteelList: ReadonlyArray<UserType> = [];

  /**
   * List of stainless steel services to display in pagination.
   * @type {ReadonlyArray<UserType>}
   */
  displayedStainlessSteelList: ReadonlyArray<UserType> = [];

  stainlessSteelId: number | undefined;
  componentStateFlags = {
    isShaking: false,
    loading: true,
    dataLoaded: false,
  };
  private routeSubscription!: Subscription;

  currentPage = 1;
  pageSize = 10;
  totalPages = 2;

  @ViewChild("errorDialog") errorDialog!: TemplateRef<ApiResponse>;
  errorMessage: string = "";

  /**
   * Array of images for the carousel.
   * @type {{ url: string }[]}
   */
  @Input() images: { url: string }[] = [
    { url: "https://s3.amazonaws.com/s3hardwareinfo/steel1.jpg" },
    { url: "https://s3.amazonaws.com/s3hardwareinfo/steel2.jpg" },
    { url: "https://s3.amazonaws.com/s3hardwareinfo/steel3.jpg" },
  ];

  currentIndex = 0;
  autoSwipeInterval: number | undefined;
  loadedPages: Set<number> = new Set();
  steel: UserType[] = [];

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private stainlessSteelService: StainlessSteelService,
    private cdr: ChangeDetectorRef,
    public dialog: MatDialog
  ) {}

  ngOnInit(): void {
    this.routeSubscription = this.route.paramMap.subscribe((params) => {
      const specializationParam = params.get("specialization_id");
      this.stainlessSteelId = specializationParam ? parseInt(specializationParam) : undefined;
      this.currentPage = 1;
      this.stainlessSteelList = [];
      this.loadedPages.clear();

      if (this.stainlessSteelId !== undefined) {
        this.getStainlessSteelCategory(this.stainlessSteelId);
      }
    });

    this.autoSwipeInterval = setInterval(() => {
      this.nextImage();
    }, 3000);
  }

  /**
   * Fetch data for a specific stainless steel category.
   * @param {number} categoryId - ID of the category to fetch data for
   */
  getStainlessSteelCategory(categoryId: number): void {
    this.componentStateFlags.loading = true;

    const cachedCategoryId = localStorage.getItem("categoryId");
    const cachedData = localStorage.getItem("stainlessSteelList");

    if (cachedCategoryId && cachedData && parseInt(cachedCategoryId) === categoryId) {
      this.stainlessSteelList = JSON.parse(cachedData);
      this.componentStateFlags.loading = false;
      this.componentStateFlags.dataLoaded = true;
      this.loadPage(1);
    } else {
      this.stainlessSteelService.getStainlessSteelBySpecialization(categoryId).subscribe(
        (data: ApiResponse) => {
          this.stainlessSteelList = data.body;
          localStorage.setItem("stainlessSteelList", JSON.stringify(this.stainlessSteelList));
          localStorage.setItem("categoryId", categoryId.toString());

          this.componentStateFlags.loading = false;
          this.componentStateFlags.dataLoaded = true;
          this.loadPage(1);
        },
        (error: ApiResponse) => {
          console.error("Error fetching stainless steel services by category:", error);
          this.errorMessage = "Error fetching stainless steel services by category. Please try again later.";
          this.componentStateFlags.loading = false;
          this.showErrorDialog(this.errorMessage);
        }
      );
    }
  }

  /**
   * Cleanup resources when the component is destroyed.
   */
  ngOnDestroy(): void {
    if (this.autoSwipeInterval) {
      clearInterval(this.autoSwipeInterval);
    }
    if (this.routeSubscription) {
      this.routeSubscription.unsubscribe();
    }
    window.removeEventListener("scroll", this.scrollHandler.bind(this));
  }

  /**
   * Navigate to a specific image index in the carousel.
   * @param {number} index - Index of the image to navigate to
   */
  goToImage(index: number): void {
    this.currentIndex = index;
  }

  /**
   * Navigate to the next image in the carousel.
   */
  nextImage(): void {
    this.currentIndex = (this.currentIndex + 1) % this.images.length;
  }

  /**
   * Navigate to the previous image in the carousel.
   */
  prevImage(): void {
    this.currentIndex = (this.currentIndex - 1 + this.images.length) % this.images.length;
  }

  /**
   * Load data for a specific page of stainless steel services.
   * @param {number} page - The page number to load
   */
  loadPage(page: number): void {
    if (page <= this.totalPages && !this.loadedPages.has(page)) {
      const startIndex = (page - 1) * this.pageSize;
      const endIndex = Math.min(page * this.pageSize, this.stainlessSteelList.length);
      const pageData = this.stainlessSteelList.slice(startIndex, endIndex);

      if (page === 1) {
        this.displayedStainlessSteelList = pageData;
      } else {
        this.displayedStainlessSteelList = [...this.displayedStainlessSteelList, ...pageData];
      }
      this.loadedPages.add(page);
    }
  }

  /**
   * Handle scroll events for infinite scrolling.
   */
  scrollHandler(): void {
    const scrollThreshold = 100;
    const scrollPosition = window.pageYOffset + window.innerHeight;
    const documentHeight = document.documentElement.scrollHeight;

    if (scrollPosition + scrollThreshold >= documentHeight && !this.componentStateFlags.loading && this.currentPage < this.totalPages) {
      this.currentPage++;
      this.componentStateFlags.loading = true;
      this.loadPage(this.currentPage);

      setTimeout(() => {
        this.componentStateFlags.loading = false;
      }, 1000);
    }
  }

  /**
   * Open a WhatsApp chat for a given number.
   * @param {number | undefined} number - The WhatsApp number to contact
   */
  openWhatsAppChat(number?: number): void {
    if (number !== undefined) {
      window.open(`https://wa.me/${number}`, "_blank");
    } else {
      console.warn("WhatsApp number is not available.");
    }
  }

  /**
   * Make a phone call to a given number.
   * @param {number} number - The phone number to call
   */
  makePhoneCall(number: number): void {
    if (number !== undefined) {
      window.open(`tel:${number}`, "_self");
    } else {
      console.warn("Contact number is not available.");
    }
  }

  /**
   * Show an error dialog with the given message.
   * @param {string} errorMessage - The error message to display
   */
  showErrorDialog(errorMessage: string): void {
    this.dialog.open(this.errorDialog, {
      data: { message: errorMessage },
    });
  }

  /**
   * Close the error dialog.
   */
  closeErrorDialog(): void {
    this.dialog.closeAll();
  }

  /**
   * Determine whether today is a weekday (not Sunday).
   * @param {string} day - The day to check
   * @returns {boolean} - True if the day is a weekday, false otherwise
   */
  isWeekday(day: string): boolean {
    const date = new Date();
    const dayOfWeek = date.getDay();
    const daysOfWeek = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
    return daysOfWeek[dayOfWeek] !== "Sunday";
  }

  /**
   * Navigate to the map view page with a given address.
   * @param {string} address - The address to show on the map
   */
  onGetDirection(address: string): void {
    this.router.navigate(["/map-view"], { queryParams: { address } });
  }

  /**
   * Start a shake animation on mouse over.
   */
  onMouseOver(): void {
    this.componentStateFlags.isShaking = true;
  }

  /**
   * Stop the shake animation on mouse out.
   */
  onMouseOut(): void {
    this.componentStateFlags.isShaking = false;
  }

  navigateToStainlessSteelDetails(stainlessSteel: UserType): void {
    this.stainlessSteelService.setSelectedStainlessSteel(stainlessSteel);
    this.router.navigate(["/stainless-steel-details"]);
  }
}
