import { Component,Input,OnInit} from '@angular/core';
import { WeddingService } from '../../services/wedding.service';
import { ActivatedRoute } from '@angular/router';
import { CommonModule } from '@angular/common';

import { UserType,ApiResponse } from '../../wedding-interface';

@Component({
  selector: 'app-wedding-details',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './wedding-details.component.html',
  styleUrl: './wedding-details.component.css'
})
export class WeddingDetailsComponent {
  weddingDetails: UserType[] = [];
  bookingFormVisible: boolean = false;
  loading: boolean = true; 
  selectedWedding: UserType | undefined = undefined;

  constructor(
    private route: ActivatedRoute,
    private weddingService: WeddingService
  ) { }

  /**
   * Parses the services data and converts it into an array of strings.
   * 
   * @param input - A string or array of strings representing services.
   * @returns An array of services.
   */
  parseServices(input: string | string[] | undefined): string[] {
    if (Array.isArray(input)) {
      return input;
    }
    return input ? input.split(',') : [];
  }

  /**
   * Lifecycle hook that initializes the component by fetching wedding details
   * and subscribing to selected wedding updates.
   */
  ngOnInit(): void {
    this.route.params.subscribe(params => {
      const weddingId = +params['id']; // Extract weddingId from route params
      this.getWeddingDetails(weddingId);
    });
  }

  /**
   * Fetches wedding details based on the provided wedding ID.
   * 
   * @param weddingId - The unique identifier for the wedding to fetch details.
   */
  getWeddingDetails(weddingId: number) {
    this.loading = true;  // Show spinner before data load
    this.weddingService.getWeddingDetails(weddingId).subscribe(
      (data: ApiResponse) => {
        this.weddingDetails = data.body || [];
        localStorage.setItem('WeddingDetails', JSON.stringify(this.weddingDetails));  // Store data in localStorage
        this.loading = false;  // Hide spinner after data is loaded
        console.log('Wedding Details:', this.weddingDetails);
      },
      (error) => {
        console.error('Error fetching wedding details:', error);
        this.loading = false;  // Hide spinner on error
      }
    );
  }

  onFileChange(event: Event) {
    const input = event.target as HTMLInputElement;
    if (input.files) {
      console.log(input.files); // Handle the file change logic here
    }
  }
  /** Toggles the visibility of the booking form. */
  toggleBookingFormVisibility() {
    this.bookingFormVisible = !this.bookingFormVisible;
  }

  @Input() images: { url: string }[] = [
    { url: 'https://s3.amazonaws.com/s3hardwareinfo/image1.jpg' },
    { url: 'https://s3.amazonaws.com/s3hardwareinfo/image2.jpg' },
    { url: 'https://s3.amazonaws.com/s3hardwareinfo/image.jpg' }
  ];
  currentIndex = 0;

  /**
   * Navigates to a specific image in the carousel.
   * 
   * @param index - The index of the image to display.
   */
  goToImage(index: number) {
    this.currentIndex = index;
  }

  /** Advances to the next image in the carousel. */
  nextImage() {
    this.currentIndex = (this.currentIndex + 1) % this.images.length;
  }

  /** Returns to the previous image in the carousel. */
  prevImage() {
    this.currentIndex = (this.currentIndex - 1 + this.images.length) % this.images.length;
  }
}
