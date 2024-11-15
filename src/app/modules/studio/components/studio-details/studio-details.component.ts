import { Component, Input, OnInit } from '@angular/core';
import { StudioService } from '../../services/studio.service';
import { ActivatedRoute } from '@angular/router';
import { BehaviorSubject } from 'rxjs';
import { UserType, ApiResponse } from '../../studio-interface';

@Component({
  selector: 'app-studio-details',
  templateUrl: './studio-details.component.html',
  styleUrls: ['./studio-details.component.css']
})
export class StudioDetailsComponent implements OnInit {

  /**
   * Holds details of the studio, fetched from the API.
   * Consider this as an immutable object after initialization.
   */
  studioDetails: UserType[] = []; 

  /**
   * Controls the visibility of the booking form.
   * Initially, the booking form is hidden.
   */
  bookingFormVisible: boolean = false;

  /**
   * Loading indicator to show data fetching status.
   * Initially set to true until the data is loaded.
   */
  loading: boolean = true;

  /**
   * Stores the currently selected studio details.
   * This is updated based on the selected studio observable.
   */
  selectedStudio: UserType | undefined = undefined;

  constructor(
    private route: ActivatedRoute,
    private studioService: StudioService
  ) { }

  /**
   * Parses a comma-separated string of services into an array.
   * This method does not mutate the original input.
   * @param servicesString - A string of services separated by commas.
   * @returns An array of service names.
   */
  parseServices(servicesString: string): string[] {
    return servicesString ? servicesString.split(/[.,]/).filter(Boolean) : [];
  }

  /**
   * Lifecycle hook to initialize component. 
   * Fetches studio details and subscribes to selected studio observable.
   */
  ngOnInit(): void {
    const studioId = 1;  // For now, using a fixed studio ID
    this.getStudioDetails(studioId);

    // Subscribe to selected studio observable
    this.studioService.selectedStudio$.subscribe((studio: UserType | undefined) => {
      this.selectedStudio = studio; // Store the selected studio
    });
  }

  /**
   * Fetches studio details based on the provided studio ID.
   * This method assumes that studio details are immutable once fetched.
   * @param studioId - The ID of the studio whose details need to be fetched.
   */
  getStudioDetails(studioId: number): void {
    this.loading = true;  // Show loading spinner while fetching data

    // Fetch studio details and handle API response
    this.studioService.getStudioDetails(studioId).subscribe(
      (data: ApiResponse) => {
        this.studioDetails = data.body || [];  // Store the fetched details
        localStorage.setItem('StudioDetails', JSON.stringify(this.studioDetails)); // Cache data
        this.loading = false;  // Hide loading spinner
        console.log('Studio Details:', this.studioDetails);
      },
      (error: any) => {
        console.error('Error fetching studio details:', error);
        this.loading = false;  // Hide loading spinner on error
      }
    );
  }

  /**
   * Toggles visibility of the booking form.
   * This function assumes that the visibility state should not be mutated directly by other components.
   */
  toggleBookingFormVisibility(): void {
    this.bookingFormVisible = !this.bookingFormVisible;
  }

  /**
   * Input property for image gallery.
   * This array of images is immutable by default.
   */
  @Input() images: { url: string }[] = [
    { url: 'https://s3.amazonaws.com/s3hardwareinfo/image1.jpg' },
    { url: 'https://s3.amazonaws.com/s3hardwareinfo/image2.jpg' },
    { url: 'https://s3.amazonaws.com/s3hardwareinfo/image.jpg' }
  ];

  /**
   * Keeps track of the current image index in the gallery.
   * The index is considered immutable after it has been updated.
   */
  currentIndex = 0;

  /**
   * Navigates to a specific image in the gallery based on the index provided.
   * @param index - The index of the image to be displayed.
   */
  goToImage(index: number): void {
    this.currentIndex = index;
  }

  /**
   * Moves to the next image in the gallery, cycling back to the first image if at the end.
   */
  nextImage(): void {
    this.currentIndex = (this.currentIndex + 1) % this.images.length;
  }

  /**
   * Moves to the previous image in the gallery, cycling back to the last image if at the beginning.
   */
  prevImage(): void {
    this.currentIndex = (this.currentIndex - 1 + this.images.length) % this.images.length;
  }
}
