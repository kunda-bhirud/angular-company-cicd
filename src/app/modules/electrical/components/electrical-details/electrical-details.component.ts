import { Component, Input, OnInit, TemplateRef, ViewChild } from '@angular/core';
import { ElectricalService } from '../../services/electrical.service';
import { ActivatedRoute } from '@angular/router';
import { CommonModule } from '@angular/common';
import { MatDialog } from '@angular/material/dialog';
import { ElectricalUserType, ElectricalApiResponse } from '../../electrical-interface';

/**
 * Component for displaying details of an electrician, including carousel, booking form, and image uploads.
 */
@Component({
  selector: 'app-electrical-details',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './electrical-details.component.html',
  styleUrls: ['./electrical-details.component.css']
})
export class ElectricalDetailsComponent implements OnInit {
  /** Array to store details of the electrician */
  electricianDetails: readonly ElectricalUserType[] = [];

  /** Array for paginated sections of data */
  pagedSections: readonly ElectricalUserType[] = [];

  /** Boolean to toggle booking form visibility */
  bookingFormVisible: boolean = false;

  /** Reference to the error dialog template */
  @ViewChild('errorDialog') errorDialog!: TemplateRef<ElectricalApiResponse>;

  /** Error message for displaying in the dialog */
  errorMessage: string = ' ';

  /** Reference for MatDialog */
  dialog!: MatDialog;

  /** Loading state for the component */
  loading: boolean = true;

  /** Array to hold the URLs of uploaded images */
  uploadedImages: string[] = [];

  /** Message to display upon successful upload */
  successMessage: string = '';

  /** Stores the selected electrical service details */
  selectedElectrical: ElectricalUserType | undefined;

  /**
   * Initializes the component with dependencies.
   * @param route Activated route instance for handling routing.
   * @param electricalService Service for fetching electrician details.
   */
  constructor(private route: ActivatedRoute, private electricalService: ElectricalService) {}

  /**
   * Parses a JSON string of offered services into an array.
   * @param servicesString String containing JSON array of services.
   * @returns Array of parsed services.
   */
  parseServices(servicesString: string): string[] {
    return JSON.parse(servicesString);
  }

  /**
   * Lifecycle hook to initialize the component and fetch electrician details.
   */
  ngOnInit(): void {
    this.getElectricianDetails(1);
    this.electricalService.selectedElectrical$.subscribe((electrical) => {
      this.selectedElectrical = electrical ?? undefined;
    });
  }

  /**
   * Toggles the visibility of the booking form.
   */
  toggleBookingFormVisibility(): void {
    this.bookingFormVisible = !this.bookingFormVisible;
  }

  /**
   * Fetches details of a specific electrician by ID.
   * @param electricianId ID of the electrician to fetch details for.
   */
  getElectricianDetails(electricianId: number): void {
    this.electricalService.getElectricianDetails(electricianId).subscribe(
      (data: ElectricalApiResponse) => {
        this.electricianDetails = data.body || [];
        localStorage.setItem('electricianDetails', JSON.stringify(this.electricianDetails));
        console.log('Electrician Details:', this.electricianDetails[0]?.offered_services);
        this.loading = false;
      },
      (error: any) => {
        this.errorMessage = 'Error fetching electrical services by category. Please try again later.';
        this.loading = false;
        this.showErrorDialog(this.errorMessage);
      }
    );
  }

  /**
   * Displays an error dialog with a specific message.
   * @param errorMessage Message to display in the error dialog.
   */
  showErrorDialog(errorMessage: string): void {
    this.dialog.open(this.errorDialog, {
      data: { message: errorMessage },
    });
  }

  /**
   * Closes all open dialogs.
   */
  closeErrorDialog(): void {
    this.dialog.closeAll();
  }

  /**
   * Handles the file input change event for uploading images.
   * @param event Event object from the file input.
   */
  onFileChange(event: Event): void {
    const input = event.target as HTMLInputElement;

    if (input.files) {
      const files = Array.from(input.files);
      this.uploadedImages = [];

      files.forEach(file => {
        const reader = new FileReader();
        reader.onload = (e: ProgressEvent<FileReader>) => {
          const result = e.target?.result as string;
          if (result) {
            this.uploadedImages.push(result);
            this.successMessage = 'Photo uploaded successfully!';
          }
        };
        reader.readAsDataURL(file);
      });
    }
  }

  /** 
   * Array of images to display in the carousel.
   */
  @Input() images: { url: string }[] = [
    { url: 'https://s3.amazonaws.com/s3hardwareinfo/image1.jpg' },
    { url: 'https://s3.amazonaws.com/s3hardwareinfo/image2.jpg' },
    { url: 'https://s3.amazonaws.com/s3hardwareinfo/image.jpg' }
  ];

  /** Index to track the current image in the carousel */
  currentIndex = 0;

  /**
   * Navigates to a specific image in the carousel.
   * @param index Index of the image to navigate to.
   */
  goToImage(index: number) {
    this.currentIndex = index;
  }

  /**
   * Navigates to the next image in the carousel.
   */
  nextImage() {
    this.currentIndex = (this.currentIndex + 1) % this.images.length;
  }

  /**
   * Navigates to the previous image in the carousel.
   */
  prevImage() {
    this.currentIndex = (this.currentIndex - 1 + this.images.length) % this.images.length;
  }
}
