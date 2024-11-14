import { Component, Input, OnInit, TemplateRef, ViewChild } from '@angular/core';
import { FurnitureService } from '../../services/furniture.service'; 
import { ActivatedRoute } from '@angular/router';
import { CommonModule } from '@angular/common';

import { UserType,ApiResponse } from '../../furniture-interface';

@Component({
  selector: 'app-furniture-details',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './furniture-details.component.html', 
  styleUrls: ['./furniture-details.component.css']
})
export class FurnitureDetailsComponent implements OnInit { 
  furnitureDetails: UserType[] = [];  
  pagedSections:UserType | undefined; 
  bookingFormVisible: boolean = false;
  @ViewChild('errorDialog') errorDialog!: TemplateRef<any>;
  errorMessage: string = '';
  dialog: any;
  loading: boolean = true;
  selectedFurniture: UserType |undefined;
  uploadedImages: string[] = []; 
  successMessage: string = ''; 

    /**
   * Constructor to initialize the component with dependencies.
   * 
   * @param route - The ActivatedRoute service to retrieve route parameters.
   * @param furnitureService - The service to fetch furniture details.
   */
  constructor(private route: ActivatedRoute, private furnitureService: FurnitureService) {} 

   /**
   * Parse the services string from the response into an array.
   * 
   * @param servicesString - The string containing the list of services.
   * @returns - An array of services.
   */
  parseServices(servicesString: string): string[] {
    return JSON.parse(servicesString);
  }

   /**
   * Initialize the component by fetching furniture details.
   * Subscribes to selected furniture changes to update the view.
   */
  ngOnInit(): void {
    this.getFurnitureDetails(1); 
    this.furnitureService.selectedFurniture$.subscribe((furniture) => { 
      this.selectedFurniture = furniture;
    });
  }

   /**  Toggles the visibility of the booking form. */
  toggleBookingFormVisibility(): void {
    this.bookingFormVisible = !this.bookingFormVisible;
  }

    /**
   * Fetch the furniture details from the service based on furniture ID.
   * 
   * @param furnitureId - The ID of the furniture to fetch details for.
   */
  getFurnitureDetails(furnitureId: number): void {
    this.furnitureService.getFurnitureDetails(furnitureId).subscribe(
      (response: ApiResponse) => {
        if (response && response.body) {
          this.furnitureDetails = response.body.map((item: UserType) => {
            return {
              ...item,
              offered_services: Array.isArray(item.offered_services)
                ? item.offered_services
                : (item.offered_services as string).replace(/"/g, '').split(',').map((s: string) => s.trim()),
          
              mode_of_payment: Array.isArray(item.mode_of_payment)
                ? item.mode_of_payment
                : (item.mode_of_payment as string).replace(/"/g, '').split(',').map((s: string) => s.trim()),
          
              gmail: item.gmail ? item.gmail.replace(/"/g, '') : ''
            };
          });
          

          localStorage.setItem('furnitureDetails', JSON.stringify(this.furnitureDetails));
          console.log('Furniture Details:', this.furnitureDetails[0]?.offered_services);
        } else {
          console.error('No data found');
        }
        this.loading = false;
      },
      (error: string) => {
        console.error('Error fetching furniture services by category:', error);
        this.errorMessage = 'Error fetching furniture services by category. Please try again later.';
        this.loading = false;
        this.showErrorDialog(this.errorMessage);
      }
    );
  }
  
  /**
   * Show the error dialog with the given error message.
   * 
   * @param errorMessage - The error message to display in the dialog.
   */
  showErrorDialog(errorMessage: string): void {
    this.dialog.open(this.errorDialog, {
      data: { message: errorMessage },
    });
  }

  closeErrorDialog(): void {
    this.dialog.closeAll();
  }

   /**
   * Handles the file input change event, processes the uploaded images, and updates the uploaded images array.
   * 
   * @param event - The file change event triggered by the file input.
   */
  onFileChange(event: Event): void {
    const input = event.target as HTMLInputElement;

    if (input.files) {
      const files = Array.from(input.files);
      this.uploadedImages = []; // Clear the array for new uploads

      files.forEach(file => {
        const reader = new FileReader();
        reader.onload = (e: any) => {
          this.uploadedImages.push(e.target.result); // Add the uploaded image URL to the array
          this.successMessage = 'Photo uploaded successfully!'; // Set success message
        };
        reader.readAsDataURL(file); // Convert the file to base64 string
      });
    }
  }
  
  /** Input property that holds an array of image objects with URLs. */
  @Input() images: { url: string }[] = [
    { url: 'https://s3.amazonaws.com/s3hardwareinfo/image2.jpg' },
    { url: 'https://s3.amazonaws.com/s3hardwareinfo/image2.jpg' },
    { url: 'https://s3.amazonaws.com/s3hardwareinfo/image2.jpg' }
  ];
  
  currentIndex = 0;
   /**
   * Navigate to a specific image by its index.
   * 
   * @param index - The index of the image to navigate to.
   */
  goToImage(index: number) {
    this.currentIndex = index;
  }

  nextImage() {
    this.currentIndex = (this.currentIndex + 1) % this.images.length;
  }

  prevImage() {
    this.currentIndex = (this.currentIndex - 1 + this.images.length) % this.images.length;
  }
}
