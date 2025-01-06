import { Component, Input, OnInit } from '@angular/core';
import { CharteredAccountantService } from '../../services/chartered-accountant.service';
import { ActivatedRoute } from '@angular/router';
import { CommonModule } from '@angular/common';

import { UserType,ApiResponse } from '../../ca-interface';

@Component({
  selector: 'app-chartered-accountant-details',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './chartered-accountant-details.component.html',
  styleUrls: ['./chartered-accountant-details.component.css']
})
export class CharteredAccountantDetailsComponent implements OnInit {
  charteredAccountantDetails: UserType[] = [];
  bookingFormVisible: boolean = false;
  loading: boolean = true; 
  slideIndex = 0;
  selectedCharteredAccountant: UserType | undefined = undefined;

  constructor(
    private route: ActivatedRoute,
    private charteredAccountantService: CharteredAccountantService
  ) { }

  /**
   * Parses the services data and converts it into an array of strings.
   * 
   * @param input - A string or array of strings representing services.
   * @returns An array of services.
   */
  parseServices(input: string | string[] | undefined): string[] {
    if (Array.isArray(input)) {
      return input;
    }
    return input ? input.split(',') : [];
  }

  /**
   * Lifecycle hook that initializes the component by fetching chartered accountant details
   * and subscribing to selected chartered accountant updates.
   */
  ngOnInit(): void {
    const charteredAccountantId = 1;  // You can change this to fetch dynamically if needed
    this.getCharteredAccountantDetails(charteredAccountantId);
    this.charteredAccountantService.selectedCharteredAccountant$.subscribe((charteredAccountant) => { 
      this.selectedCharteredAccountant = charteredAccountant; });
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

  /**
   * Fetches chartered accountant details based on the provided chartered accountant ID.
   * 
   * @param charteredAccountantId - The unique identifier for the chartered accountant to fetch details.
   */
  getCharteredAccountantDetails(charteredAccountantId: number){
    this.loading = true;  // Show spinner before data load
    this.charteredAccountantService.getCharteredAccountantDetails(charteredAccountantId).subscribe(
      (data: ApiResponse) => {
        this.charteredAccountantDetails = data.body || [];
        localStorage.setItem('CharteredAccountantDetails', JSON.stringify(this.charteredAccountantDetails));  // Store data in localStorage
        this.loading = false;  // Hide spinner after data is loaded
      },
      (error) => {
        this.loading = false;  // Hide spinner on error
      }
    );
  }

  /** Toggles the visibility of the booking form. */
  toggleBookingFormVisibility(){
    this.bookingFormVisible = !this.bookingFormVisible;
  }

  @Input() images: { url: string }[] = [
    { url: 'https://s3.amazonaws.com/s3hardwareinfo/image1.jpg' },
    { url: 'https://s3.amazonaws.com/s3hardwareinfo/image2.jpg' },
    { url: 'https://s3.amazonaws.com/s3hardwareinfo/image.jpg' }
  ];
  currentIndex = 0;

  /**
   * Navigates to a specific image in the carousel.
   * 
   * @param index - The index of the image to display.
   */
  goToImage(index: number) {
    this.currentIndex = index;
  }

  /** Advances to the next image in the carousel. */
  nextImage() {
    this.currentIndex = (this.currentIndex + 1) % this.images.length;
  }

  /** Returns to the previous image in the carousel. */
  prevImage() {
    this.currentIndex = (this.currentIndex - 1 + this.images.length) % this.images.length;
  }
}
