import { CommonModule } from '@angular/common';
import { Component, Input, OnInit, TemplateRef, ViewChild } from '@angular/core';

import { PaintService } from '../../services/paint.service';
import { PaintApiResponse, PaintUserType } from '../../paint-interface';

@Component({
  selector: 'app-paint-details',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './paint-details.component.html',
  styleUrls: ['./paint-details.component.css']
})
export class PaintDetailsComponent implements OnInit {
  // Initialize as an empty array
  paintDetails: PaintUserType[] = [];
  pagedSections: PaintUserType[] = [];
  bookingFormVisible: boolean = false;
  @ViewChild('errorDialog') errorDialog!: TemplateRef<string>;
  errorMessage: string = '';
  loading: boolean = true;
  uploadedImages: string[] = [];
  successMessage: string = '';
  selectedPaint: PaintUserType | undefined = undefined;
  slideIndex = 0;
  /**
   * Constructor to inject dependencies
   * @param paintService Service to manage paint data
   */
  constructor(private paintService: PaintService) { }

  /**
   * Parses a JSON-formatted string into an array of services
   * @param servicesString - The JSON string of services
   * @returns Parsed array of services
   */
  parseServices(servicesString: string): string[] {
    return JSON.parse(servicesString);
  }

  /**
     * Entry point function for initializing the component's logic.
     */
  entryPoint(): void {
    this.getPaintDetails(1); // Example of initial data load
    
  }
 
  /**
   * OnInit lifecycle hook to initialize component state
   */
  ngOnInit() {
    this.getPaintDetails(1);
    this.paintService.selectedPaint$.subscribe((paint) => {
      this.selectedPaint = paint;
      this.showSlides() 
    });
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
   * Fetches paint details based on paint ID and caches the data in local storage
   * @param paintId - The ID of the paint to fetch details for
   */
  getPaintDetails(paintId: number) {
    this.paintService.getPaintDetails(paintId).subscribe(
      (response: PaintApiResponse) => {
        if (response && response.body) {
          this.paintDetails = response.body.map((item) => ({
            ...item,
            offered_services: Array.isArray(item.offered_services) ? item.offered_services : JSON.parse(item.offered_services || '[]'),
            mode_of_payment: Array.isArray(item.mode_of_payment) ? item.mode_of_payment : JSON.parse(item.mode_of_payment)
          }));

          localStorage.setItem('paintDetails', JSON.stringify(this.paintDetails));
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

  onFileChange(event: Event) {
    const input = event.target as HTMLInputElement;
    if (input.files) {
      const files = Array.from(input.files);
      this.uploadedImages = [];

      files.forEach(file => {
        const reader = new FileReader();
        reader.onload = (e: ProgressEvent<FileReader>) => {
          if (e.target && e.target.result) {
            this.uploadedImages.push(e.target.result as string);
            this.successMessage = 'Photo uploaded successfully!';
          }
        };
        reader.readAsDataURL(file);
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
