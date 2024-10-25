import { Component, Input, OnInit, TemplateRef, ViewChild } from '@angular/core';
import { GoldshopService } from '../../services/goldshop.service'; // Updated service import
import { ActivatedRoute } from '@angular/router';
import { CommonModule } from '@angular/common';
import { BehaviorSubject } from 'rxjs';

@Component({
  selector: 'app-goldshop-details', // Updated selector
  standalone: true,
  imports: [CommonModule],
  templateUrl: './goldshop-details.component.html', // Updated template URL
  styleUrls: ['./goldshop-details.component.css'] // Updated style URL
})
export class GoldshopDetailsComponent implements OnInit { // Updated class name
  goldshopDetails: any[] = [];  // Initialize as an empty array
  pagedSections: any[] = []; 
  bookingFormVisible: boolean = false;
  @ViewChild('errorDialog') errorDialog!: TemplateRef<any>;
  errorMessage: string = '';
  dialog: any;
  loading: boolean = true;

  uploadedImages: string[] = []; // Array to hold the URLs of uploaded images
  successMessage: string = ''; // Message to display upon successful upload
  selectedGoldshop: any; // Updated selected variable
  
  constructor(private route: ActivatedRoute, private goldshopService: GoldshopService) {} // Updated service

  parseServices(servicesString: string): string[] {
    return JSON.parse(servicesString);
  }

  ngOnInit(): void {
    this.getGoldshopDetails(1); // Updated method call
    this.goldshopService.selectedGoldshop$.subscribe((goldshop) => { // Updated observable
      this.selectedGoldshop = goldshop; // Updated variable
    });
  }

  toggleBookingFormVisibility(): void {
    this.bookingFormVisible = !this.bookingFormVisible;
  }
  
  
  getGoldshopDetails(goldshopId: number): void {
    this.loading = true;
    this.goldshopService.getGoldshopDetails(goldshopId).subscribe(
      (data: { body: any[] }) => {
        if (data.body && data.body.length > 0) {
          const item = data.body[0];
  
          // Parse and assign fields to goldshopDetails
          this.goldshopDetails = [{
            ...item,
            offered_services: item.offered_services ? item.offered_services.split(/,\s*/) : [], // Correct split logic
            type: item.type ? item.type.split(/,\s*/) : [], // Correct split logic for type
          }];
  
          // Store details in localStorage and log for verification
          localStorage.setItem('goldshopDetails', JSON.stringify(this.goldshopDetails));
          console.log('Goldshop Details:', this.goldshopDetails[0]?.offered_services);
        } else {
          console.error('No data found');
        }
        this.loading = false;
      },
      (error: any) => {
        console.error('Error fetching goldshop services by category:', error);
        this.errorMessage = 'Error fetching goldshop services by category. Please try again later.';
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
    { url: 'https://s3.amazonaws.com/s3hardwareinfo/image1.jpg' },
    { url: 'https://s3.amazonaws.com/s3hardwareinfo/image2.jpg' },
    { url: 'https://s3.amazonaws.com/s3hardwareinfo/image.jpg' }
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


