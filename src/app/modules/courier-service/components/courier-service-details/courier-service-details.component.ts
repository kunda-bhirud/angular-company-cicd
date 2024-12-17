import { Component, Input, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CourierServicesService } from '../../services/courier-service.service';
import { ApiResponse, UserType } from '../../courier-service-interface';

@Component({
  selector: 'app-courier-service-details',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './courier-service-details.component.html',
  styleUrl: './courier-service-details.component.css'
})
export class CourierServiceDetailsComponent implements OnInit {
  /** Array of courier service details (Immutable) */
  courierservicesDetails: readonly UserType[] = []; 

  /** Visibility toggle for booking form */
  bookingFormVisible: boolean = false;

  /** Spinner visibility indicator */
  loading: boolean = true; 

  /** Error message to display on data fetch error */
  errorMessage: string = ''; 

  /** Currently selected courier service (Immutable outside this component) */
  selectedCourierServices: UserType | undefined; 
  slideIndex = 0;
  /**
   * Input property for image carousel
   * @type {{ url: string }[]}
   */
  @Input() images: ReadonlyArray<{ url: string }> = [
    { url: 'https://s3.amazonaws.com/s3hardwareinfo/image1.jpg' },
    { url: 'https://s3.amazonaws.com/s3hardwareinfo/image2.jpg' },
    { url: 'https://s3.amazonaws.com/s3hardwareinfo/image.jpg' }
  ];

  /** Current index of the displayed image in the carousel */
  currentIndex = 0;

  constructor(
    private courierservicesService: CourierServicesService
  ) { }

  /**
   * Parses a comma-separated string of services into an array.
   * @param {string} servicesString - Comma-separated string of services.
   * @returns {readonly string[]} Immutable array of services.
   */
  parseServices(servicesString: string): readonly string[] {
    return servicesString ? servicesString.split(', ') : [];
  }

  /**
   * Angular lifecycle hook that initializes the component.
   */
  ngOnInit(): void {
    const courierservicesId = 3; // Example ID, replace with actual logic
    this.getCourierServicesDetails(courierservicesId);
    this.courierservicesService.selectedCourierServices$.subscribe((courierservices) => { 
      // Keep selectedCourierServices immutable outside this component
      this.selectedCourierServices = courierservices ?? undefined; 
      this.showSlides();
    });
  }


  showSlides() {
    const slides = document.getElementsByClassName("mySlides") as HTMLCollectionOf<HTMLElement>;
  
    for (let i = 0; i < slides.length; i++) {
      slides[i].classList.remove("active");  // Remove active class from all images
    }
  
    this.slideIndex++;
    if (this.slideIndex > slides.length) {
      this.slideIndex = 1;  // Reset to the first image after the last one
    }
  
    slides[this.slideIndex - 1].classList.add("active");  // Add active class to the current image
    setTimeout(() => this.showSlides(), 3000);  // Change image every 3 seconds
  }
  /**
   * Fetches the courier service details from the server.
   * @param {number} courierservicesId - ID of the courier service to fetch.
   */
  getCourierServicesDetails(courierservicesId: number) {
    this.loading = true;
    this.courierservicesService.getCourierServicesDetails(courierservicesId).subscribe(
      (response: ApiResponse) => {
        if (response && response.body) {
          const servicesArray = Array.isArray(response.body) ? response.body : [];
          this.courierservicesDetails = servicesArray.map((item: UserType) => ({
            ...item,
            facilities: Array.isArray(item.facilities) ? item.facilities : this.parseServices(item.facilities),
            offered_services: Array.isArray(item.offered_services) ? item.offered_services : this.parseServices(item.offered_services),
            mode_of_payment: Array.isArray(item.mode_of_payment) ? item.mode_of_payment : this.parseServices(item.mode_of_payment),
          })) as unknown as readonly UserType[]; // Assign as readonly

          localStorage.setItem('courierservicesDetails', JSON.stringify(this.courierservicesDetails));
        } else {
          this.setErrorMessage('No data available for courier services.');
        }
        this.loading = false;
      },
      (error: UserType) => {
        this.setErrorMessage('Error fetching courier services details. Please try again later.');
        this.loading = false;
        this.showErrorDialog(this.errorMessage);
      }
    );
  }

  /**
   * Parses JSON strings safely.
   * @param {string} data - JSON string to parse.
   * @returns {readonly UserType[]} Parsed immutable array of UserType objects.
   */
  parseJson(data: string): readonly UserType[] {
    try {
      return JSON.parse(data || '[]') as readonly UserType[];
    } catch (e) {
      return [];
    }
  }

  /**
   * Sets the error message to display.
   * @param {string} errorMessage - Error message to display.
   */
  setErrorMessage(errorMessage: string) {
    this.errorMessage = errorMessage;
  }

  /**
   * Displays an error dialog.
   * @param {string} errorMessage - Error message to show in the dialog.
   */
  showErrorDialog(errorMessage: string) {
  }

  /**
   * Toggles the visibility of the booking form.
   */
  toggleBookingFormVisibility() {
    this.bookingFormVisible = !this.bookingFormVisible;
  }

  /**
   * Sets the carousel to display a specific image by index.
   * @param {number} index - Index of the image to display.
   */
  goToImage(index: number) {
    this.currentIndex = index;
  }

  /**
   * Advances the carousel to the next image.
   */
  nextImage() {
    this.currentIndex = (this.currentIndex + 1) % this.images.length;
  }

  /**
   * Moves the carousel to the previous image.
   */
  prevImage() {
    this.currentIndex = (this.currentIndex - 1 + this.images.length) % this.images.length;
  }
}
