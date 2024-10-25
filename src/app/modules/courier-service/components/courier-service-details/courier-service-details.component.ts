import { Component, Input, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { CommonModule } from '@angular/common';
import { CourierServicesService } from '../../services/courier-service.service';

@Component({
  selector: 'app-courier-service-details',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './courier-service-details.component.html',
  styleUrl: './courier-service-details.component.css'
})
export class CourierServiceDetailsComponent implements OnInit {
  courierservicesDetails: any[] = [];
  bookingFormVisible: boolean = false;
  loading: boolean = true; // Spinner visibility
  errorMessage: string = ''; // Error message display
  selectedCourierServices: any;
  
   // Input property for image carousel
  @Input() images: { url: string }[] = [
    { url: 'https://s3.amazonaws.com/s3hardwareinfo/image1.jpg' },
    { url: 'https://s3.amazonaws.com/s3hardwareinfo/image2.jpg' },
    { url: 'https://s3.amazonaws.com/s3hardwareinfo/image.jpg' }
  ];
  currentIndex = 0;

  constructor(
    private route: ActivatedRoute,
    private carservicesService: CourierServicesService
  ) { }

   // Parse a comma-separated string of services into an array
  parseServices(servicesString: string): string[] {
    return servicesString ? servicesString.split(',') : [];
  }

  ngOnInit(): void {
    const carservicesId = 3; // Example ID, you can replace it with actual logic
    this.getCarServicesDetails(carservicesId);
    this.carservicesService.selectedCourierServices$.subscribe((courierservices) => { 
      this.selectedCourierServices = courierservices; 
    });
  }

  getCarServicesDetails(carservicesId: number): void {
    this.loading = true; // Show spinner before data load
    this.carservicesService.getCourierServicesDetails(carservicesId).subscribe(
      (response: any) => {
        if (response && response.body) {
          // Handle the response and ensure the data is an array
          const servicesArray = Array.isArray(response.body) ? response.body : [];
          
          this.courierservicesDetails = servicesArray.map((item: any) => ({
            ...item,
            offered_services: item.offered_services
            ? item.offered_services.split(',').map((service: string) => service.trim()) // Parse offered_services like facilities
            : [], // Default to an empty array if not present
              
            mode_of_payment: Array.isArray(item.mode_of_payment)
              ? item.mode_of_payment
              : this.parseJson(item.mode_of_payment),     // Parse mode_of_payment
              facilities: item.facilities ? item.facilities.split(',').map((f: string) => f.trim()) : [] // Parse facilities
          }));

          // Store the details in localStorage
          localStorage.setItem('courierservicesDetails', JSON.stringify(this.courierservicesDetails));
          console.log('Courier Services Details:', this.courierservicesDetails[0]?.offered_services);
        } else {
          console.error('No data found');
          this.setErrorMessage('No data available for courier services.');
        }
        this.loading = false; // Hide spinner after data is loaded
      },
      (error: any) => {
        console.error('Error fetching car services details:', error); // Log error
        this.setErrorMessage('Error fetching car services details. Please try again later.');
        this.loading = false; // Hide spinner on error
        this.showErrorDialog(this.errorMessage); // Display error dialog
      }
    );
  }

  // Utility function to parse JSON strings safely
  parseJson(data: string): any[] {
    try {
      return JSON.parse(data || '[]');
    } catch (e) {
      console.error('Error parsing JSON:', e);
      return [];
    }
  }

  setErrorMessage(errorMessage: string): void {
    this.errorMessage = errorMessage; // Set the error message string
  }

  showErrorDialog(errorMessage: string): void {
    // Implementation for displaying the error dialog (can use a modal or toast)
    console.log('Error Dialog:', errorMessage); // Replace with actual dialog logic
  }

  toggleBookingFormVisibility(): void {
    this.bookingFormVisible = !this.bookingFormVisible;
  }

  // Image Carousel Logic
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

