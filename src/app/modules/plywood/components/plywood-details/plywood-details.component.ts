import { Component, Input, OnInit, TemplateRef, ViewChild } from '@angular/core';
import { plywoodService } from '../../services/plywood.service'; // Update the service import
import { ActivatedRoute } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
@Component({
  selector: 'app-plywood-details',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './plywood-details.component.html', // Update the template URL
  styleUrls: ['./plywood-details.component.css']  // Update the style URL
})
export class PlywoodDetailsComponent implements OnInit {
  plywoodDetails: any[] = [];  // Update to plywoodDetails
  pagedSections: any[] = []; 
  bookingFormVisible: boolean = false;
  @ViewChild('errorDialog') errorDialog!: TemplateRef<any>;
  errorMessage: string = '';
  dialog: any;
  loading: boolean = true;
  selectedPlywood: any;
  uploadedImages: string[] = []; // Array to hold the URLs of uploaded images
  successMessage: string = ''; // Message to display upon successful upload

  constructor(private route: ActivatedRoute, private plywoodService: plywoodService) {} // Update service injection

  parseServices(servicesString: string): string[] {
    return JSON.parse(servicesString);
  }

  ngOnInit(): void {
    this.getPlywoodDetails(1); // Update method call
    this.plywoodService.selectedPlywood$.subscribe((plywood) => {
      this.selectedPlywood = plywood;
    });
  }

  toggleBookingFormVisibility(): void {
    this.bookingFormVisible = !this.bookingFormVisible;
  }

  getPlywoodDetails(plywoodId: number): void {  
    this.plywoodService.getPlywoodDetails(plywoodId).subscribe(
      (response: { body: any; }) => {
        if (response && response.body) {
          this.plywoodDetails = response.body.map((item: any) => {
            // Parse JSON string fields like offered_services and mode_of_payment
            return {
              ...item,
              offered_services: JSON.parse(item.offered_services),  // Parse offered_services
              mode_of_payment: JSON.parse(item.mode_of_payment)      // Parse mode_of_payment
            };
          });
          localStorage.setItem('plywoodDetails', JSON.stringify(this.plywoodDetails));  // Store in localStorage
          console.log('Plywood Details:', this.plywoodDetails[0]?.offered_services);
        } else {
          console.error('No data found');
        }
        this.loading = false;
      },
      (error: any) => {
        console.error('Error fetching plywood services by category:', error);
        this.errorMessage = 'Error fetching plywood services by category. Please try again later.';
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
