import { Component, Input, OnInit, TemplateRef, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';

import { BikeService } from '../../Services/bike.service';
import {  IBikeUser, IApiResponse} from '../../bike-interfaces';


@Component({
  selector: 'app-bike-details',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './bike-details.component.html',
  styleUrls: ['./bike-details.component.css']
})

/**
 * BikeDetailsComponent displays details of a specific bike service provider.
 * Fetches and displays data from the BikeService, with optional features like
 * booking form visibility toggle, image carousel, and file upload for images.
 */
export class BikeDetailsComponent implements OnInit {
bikeDetails: IBikeUser[] = [];  
pagedSections: IBikeUser[] = []; 
bookingFormVisible: boolean = false;
@ViewChild('errorDialog') errorDialog!: TemplateRef<string>;
errorMessage: string = '';
loading: boolean = true;
uploadedImages: string[] = []; 
successMessage: string = ''; 
selectedBike: IBikeUser| undefined = undefined;
j: any;
slideIndex = 0;
mode_of_payment: any;

  /**
   * Initializes component dependencies.
   * @param bikeService - Service to manage bike data fetching and updates
   */
constructor(private bikeService: BikeService) {}

  /**
   * Parses a string containing services and returns an array of service names.
   * @param servicesString - String containing services data in JSON or CSV format
   * @returns Array of service names
   */
parseServices(servicesString: string): string[] {
  return JSON.parse(servicesString);
}
BikeDetails(): void{
this.getBikeDetails(2);
}
ngOnInit()
{
  this.getBikeDetails(2);
  this.bikeService.selectedBike$.subscribe((bike) => 
    {
      this.selectedBike = bike;
    });
    this.showSlides();
}


showSlides() {
  const slides = document.getElementsByClassName("mySlides") as HTMLCollectionOf<HTMLElement>;

  for (let i = 0; i < slides.length; i++) {
    slides[i].classList.remove("active");  // Remove active class from all images
  }

  this.slideIndex++;
  if (this.slideIndex > slides.length) {
    this.slideIndex = 1;  // Reset to the first image after the last one
  }

  slides[this.slideIndex - 1].classList.add("active");  // Add active class to the current image
  setTimeout(() => this.showSlides(), 3000);  // Change image every 3 seconds
}
toggleBookingFormVisibility() {
  this.bookingFormVisible = !this.bookingFormVisible;
}

 /**
  * Fetches details for a specific bike service by category ID.
 * @param paintId - Category ID of the bike service
 */
getBikeDetails(paintId: number) 
{
  this.bikeService.getBikeDetails(paintId).subscribe(
    (response: IApiResponse) => {
      if (response && response.body) {
        this.bikeDetails = response.body.map((item) => {
          return {
            ...item,
            offered_services: this.parseArray(item.offered_services),
            facilities: this.parseArray(item.facilities),
          };
        });
        
        localStorage.setItem('bikeDetails', JSON.stringify(this.bikeDetails));  
      } else {
      }
      this.loading = false;
    },
    (error: string) => {
      this.errorMessage = 'Error fetching trader services by category. Please try again later.';
      this.loading = false;
      
    }
  );
}

  /**
   * Parses data as an array, handling both JSON and CSV formats.
   * @param data - Data string to be parsed
   * @returns Parsed array of data items
   */
parseArray(data: any): string[] {
  if (Array.isArray(data)) {
    return data;
  } else if (typeof data === 'string') {
    try {
      return JSON.parse(data);
    } catch {
      return data.split(','); 
    }
  }
  return []; 
}
onFileChange(event: Event) {
  const input = event.target as HTMLInputElement;

  if (input.files) {
    const files = Array.from(input.files);
    this.uploadedImages = []; // Clear the array for new uploads

    files.forEach(file => {
      const reader = new FileReader();
      reader.onload = (e: ProgressEvent<FileReader>) => {
        // Ensure e.target.result is treated as a string, which is the base64 result
        if (e.target && e.target.result) {
          this.uploadedImages.push(e.target.result as string); 
          this.successMessage = 'Photo uploaded successfully!'; 
        }
      };
      reader.readAsDataURL(file); 
    });
  }
}
bike = {
  shop_name: '',
  experience: '',
  opening_time: '',
  closing_time: '',
  closing_day: '',
  address: ''
};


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
