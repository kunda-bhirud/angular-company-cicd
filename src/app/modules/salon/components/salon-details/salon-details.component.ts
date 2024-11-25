import { Component, Input, OnInit, TemplateRef, ViewChild } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { SalonService } from '../../services/salon.service';
import { CommonModule } from '@angular/common';
import { ISalon, ISalonApiResponse } from '../../salon-interface';

@Component({
  selector: 'app-salon-details',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './salon-details.component.html',
  styleUrls: ['./salon-details.component.css'],
})
export class SalonDetailsComponent implements OnInit {
  /** Array to store fetched parlour details, immutable by default */
   parlour: ISalon[] = [];

  /** Stores parsed details for a single parlour */
  readonly ParlourDetails: ISalon[] = [];

  /** Paged sections of parlours (used in pagination) */
  readonly pagedSections: ISalon[] = [];

  /** Determines if the booking form should be visible */
  bookingFormVisible: boolean = false;

  /** Reference to the error dialog template */
  @ViewChild('errorDialog') errorDialog!: TemplateRef<any>;

  /** Error message to display in the error dialog */
  errorMessage: string = '';

  /** Determines if data is currently being loaded */
  loading: boolean = true;

  /** URLs of uploaded images */
  readonly uploadedImages: string[] = [];

  /** Success message for any operation */
  successMessage: string = '';

  /** Holds the currently selected salon */
  selectedSalon: Readonly<ISalon> | undefined;

  /** Images used in the carousel */
  @Input() readonly images: { url: string }[] = [
    { url: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRY0N-xFW4v8QF0zJVqer0Nm8qGLSdPNUwthQ&s' },
    { url: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRY0N-xFW4v8QF0zJVqer0Nm8qGLSdPNUwthQ&s' },
    { url: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRY0N-xFW4v8QF0zJVqer0Nm8qGLSdPNUwthQ&s' },
  ];

  /** Index of the current image being displayed in the carousel */
  currentIndex: number = 0;

  constructor(private route: ActivatedRoute, private SalonService: SalonService) {}

  /** Lifecycle hook: Fetches salon details and subscribes to selected salon updates */
  ngOnInit() {
    this.getSalonDetails(1);

    // Observing salon service for updates
    this.SalonService.selectedSalonServices$.subscribe((salon) => {
      this.selectedSalon = salon;
    });
  }

  onFileChange($event: Event) {
    throw new Error('Method not implemented.');
    }
    
  /**
   * Parses a JSON string of services into an array
   * @param servicesString - The JSON string of services
   * @returns Array of service strings
   */
  parseServices(servicesString: string): string[] {
    return JSON.parse(servicesString);
  }

  /**
   * Fetches salon details by ID and updates the parlour array.
   * @param SalonId - The ID of the salon to fetch
   */
  getSalonDetails(SalonId: number) {
    this.SalonService.getSalonDetails(SalonId).subscribe(
      (data) => {
        this.parlour = [...data.body]; // Immutable assignment
        localStorage.setItem('ParlourDetails', JSON.stringify(this.parlour));
        console.log('Parlour Details:', this.parlour[0]?.offered_services);
      },
      (error) => {
        console.error('Error fetching parlour details:', error);
      }
    );
  }

  /**
   * Navigates to the specified image in the carousel
   * @param index - The index of the image to display
   */
  goToImage(index: number) {
    this.currentIndex = index;
  }

  /** Displays the next image in the carousel */
  nextImage() {
    this.currentIndex = (this.currentIndex + 1) % this.images.length;
  }

  /** Displays the previous image in the carousel */
  prevImage() {
    this.currentIndex = (this.currentIndex - 1 + this.images.length) % this.images.length;
  }
}
