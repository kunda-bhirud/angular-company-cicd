import { Component, Input, OnInit } from '@angular/core';
import { CarServicesService } from '../../services/carservices.service';
import { ActivatedRoute } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-carservices-details',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './carservices-details.component.html',
  styleUrls: ['./carservices-details.component.css']
})
export class CarServicesDetailsComponent implements OnInit {
  carservicesDetails: any[] = [];
  bookingFormVisible: boolean = false;
  loading: boolean = true; // Spinner visibility
  errorMessage: string = ''; // Error message display
  selectedCarServices: any;
  
  @Input() images: { url: string }[] = [
    { url: 'https://s3.amazonaws.com/s3hardwareinfo/image1.jpg' },
    { url: 'https://s3.amazonaws.com/s3hardwareinfo/image2.jpg' },
    { url: 'https://s3.amazonaws.com/s3hardwareinfo/image.jpg' }
  ];
  currentIndex = 0;

  constructor(
    private route: ActivatedRoute,
    private carservicesService: CarServicesService
  ) { }

  parseServices(servicesString: string): string[] {
    return servicesString ? servicesString.split(',') : [];
  }

  ngOnInit(): void {
    const carservicesId = 3; // Example ID, you can replace it with actual logic
    this.getCarServicesDetails(carservicesId);
    this.carservicesService.selectedCarServices$.subscribe((carservices) => { 
      this.selectedCarServices = carservices; 
    });
  }

  getCarServicesDetails(carservicesId: number): void {
    this.loading = true; // Show spinner before data load
    this.carservicesService.getCarServicesDetails(carservicesId).subscribe(
      (response: any) => {
        if (response && response.body) {
          // Handle the response and ensure the data is an array
          const servicesArray = Array.isArray(response.body) ? response.body : [];
          
          this.carservicesDetails = servicesArray.map((item: any) => ({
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
          localStorage.setItem('carservicesDetails', JSON.stringify(this.carservicesDetails));
          console.log('Car Services Details:', this.carservicesDetails[0]?.offered_services);
        } else {
          console.error('No data found');
          this.setErrorMessage('No data available for car services.');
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
