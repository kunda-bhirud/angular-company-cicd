import { Component, Input, OnInit, TemplateRef, ViewChild } from '@angular/core';
import { FurnitureService } from '../../services/furniture.service'; // Update service name
import { ActivatedRoute } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-furniture-details', // Update selector
  standalone: true,
  imports: [CommonModule],
  templateUrl: './furniture-details.component.html', // Update template file name
  styleUrls: ['./furniture-details.component.css']
})
export class FurnitureDetailsComponent implements OnInit { // Update class name
  furnitureDetails: any[] = [];  // Initialize as an empty array
  pagedSections: any[] = []; 
  bookingFormVisible: boolean = false;
  @ViewChild('errorDialog') errorDialog!: TemplateRef<any>;
  errorMessage: string = '';
  dialog: any;
  loading: boolean = true;
  selectedFurniture: any; // Update variable name
  uploadedImages: string[] = []; // Array to hold the URLs of uploaded images
  successMessage: string = ''; // Message to display upon successful upload

  constructor(private route: ActivatedRoute, private furnitureService: FurnitureService) {} // Update service name

  parseServices(servicesString: string): string[] {
    return JSON.parse(servicesString);
  }

  ngOnInit(): void {
    this.getFurnitureDetails(1); // Update method call
    this.furnitureService.selectedFurniture$.subscribe((furniture) => { // Update subscription
      this.selectedFurniture = furniture;
    });
  }

  toggleBookingFormVisibility(): void {
    this.bookingFormVisible = !this.bookingFormVisible;
  }

  getFurnitureDetails(furnitureId: number): void { // Update method name
    this.furnitureService.getFurnitureDetails(furnitureId).subscribe( // Update service call
      (response: { body: any; }) => {
        if (response && response.body) {
          this.furnitureDetails = response.body.map((item: any) => {
            // Parse JSON string fields like offered_services and mode_of_payment
            return {
              ...item,
              offered_services: Array.isArray(item.offered_services)
                ? item.offered_services
                : JSON.parse(item.offered_services || '[]'),  // Parse offered_services
              mode_of_payment: Array.isArray(item.mode_of_payment)
                ? item.mode_of_payment
                : JSON.parse(item.mode_of_payment || '[]'),     // Parse mode_of_payment
              gmail: item.gmail ? item.gmail.replace(/"/g, '') : '' // Remove extra quotes from gmail
            };
          });
          localStorage.setItem('furnitureDetails', JSON.stringify(this.furnitureDetails));  // Store in localStorage
          console.log('Furniture Details:', this.furnitureDetails[0]?.offered_services);
        } else {
          console.error('No data found');
        }
        this.loading = false;
      },
      (error: any) => {
        console.error('Error fetching furniture services by category:', error); // Update error message
        this.errorMessage = 'Error fetching furniture services by category. Please try again later.'; // Update error message
        this.loading = false;
        this.showErrorDialog(this.errorMessage);
      }
    );
  }

  showErrorDialog(errorMessage: string): void {
    this.dialog.open(this.errorDialog, {
      data: { message: errorMessage },
    });
  }

  closeErrorDialog(): void {
    this.dialog.closeAll();
  }

  // This method handles the file input change event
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
  
  @Input() images: { url: string }[] = [
    { url: 'https://s3.amazonaws.com/s3hardwareinfo/image2.jpg' },
    { url: 'https://s3.amazonaws.com/s3hardwareinfo/image2.jpg' },
    { url: 'https://s3.amazonaws.com/s3hardwareinfo/image2.jpg' }
  ];
  
  currentIndex = 0;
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
