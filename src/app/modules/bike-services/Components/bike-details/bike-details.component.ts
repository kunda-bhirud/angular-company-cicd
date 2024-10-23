import { Component, Input, OnInit, TemplateRef, ViewChild } from '@angular/core';
import { BikeService } from '../../Services/bike.service';
import { ActivatedRoute } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-bike-details',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './bike-details.component.html',
  styleUrls: ['./bike-details.component.css']
})
export class BikeDetailsComponent implements OnInit {
  paintDetails: any[] = [];  // Initialize as an empty array
  pagedSections: any[] = []; 
  bookingFormVisible: boolean = false;
  @ViewChild('errorDialog') errorDialog!: TemplateRef<any>;
  errorMessage: string = '';
  dialog: any;
  loading: boolean = true;
  uploadedImages: string[] = []; // Array to hold the URLs of uploaded images
  successMessage: string = ''; // Message to display upon successful upload
  selectedPaint: any;
  
  
  constructor(private route: ActivatedRoute, private bikeService: BikeService) {}
  parseServices(servicesString: string): string[] {
    return JSON.parse(servicesString);
  }

  
  ngOnInit(): void {
    this.getPaintDetails(1);
    this.bikeService.selectedPaint$.subscribe((paint) => {
        this.selectedPaint = paint;
    });
}

  toggleBookingFormVisibility(): void {
    this.bookingFormVisible = !this.bookingFormVisible;
  }

  getPaintDetails(paintId: number): void {
    this.bikeService.getPaintDetails(paintId).subscribe(
      (response: { body: any; }) => {
        if (response && response.body) {
          this.paintDetails = response.body.map((item: any) => {
            return {
              ...item,
              offered_services: item.offered_services.split(','),  // Split by comma
              facilities: item.facilities.split(',')  // Split by comma
            };
          });
          localStorage.setItem('paintDetails', JSON.stringify(this.paintDetails));  // Store in localStorage
          console.log('Paint Details:', this.paintDetails[0]?.offered_services);
        } else {
          console.error('No data found');
        }
        this.loading = false;
      },
      (error: any) => {
        console.error('Error fetching trader services by category:', error);
        this.errorMessage = 'Error fetching trader services by category. Please try again later.';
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

 

  paint = {
    shop_name: '',
    experience: '',
    opening_time: '',
    closing_time: '',
    closing_day: '',
    address: ''
  };


  @Input() images: { url: string }[] = [
    { url: 'https://s3bikeservicebucket.s3.us-east-1.amazonaws.com/bike_service_info/image1_1.jpg' },
    { url: 'https://s3bikeservicebucket.s3.us-east-1.amazonaws.com/bike_service_info/image2_1.jpg' },
    { url: 'https://s3bikeservicebucket.s3.us-east-1.amazonaws.com/bike_service_info/image3_1.jpg' }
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

