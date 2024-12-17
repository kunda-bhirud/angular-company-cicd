import { Component, Input, OnInit } from '@angular/core';
import { CharteredAccountantService } from '../../services/chartered-accountant.service';
import { ActivatedRoute } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-chartered-accountant-details', // Changed component selector
  standalone: true,
  imports: [CommonModule],
  templateUrl: './chartered-accountant-details.component.html', // Changed template and style URLs
  styleUrls: ['./chartered-accountant-details.component.css']
})
export class CharteredAccountantDetailsComponent implements OnInit {
  charteredAccountantDetails: any[] = []; // Changed variable name
  bookingFormVisible: boolean = false;
  loading: boolean = true; // Add loading variable for spinner
  selectedCharteredAccountant: any; // Changed variable name
  slideIndex = 0;

  constructor(
    private route: ActivatedRoute,
    private charteredAccountantService: CharteredAccountantService // Changed service injection
  ) { }

  parseServices(servicesString: string): string[] {
    return servicesString ? servicesString.split(',') : [];
  }

  ngOnInit(): void {
    const charteredAccountantId = 1;  // You can change this to fetch dynamically if needed
    this.getCharteredAccountantDetails(charteredAccountantId); // Changed method call
    this.charteredAccountantService.selectedCharteredAccountant$.subscribe((charteredAccountant: any) => { 
      this.selectedCharteredAccountant = charteredAccountant; // Changed variable name
      this.showSlides();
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


  getCharteredAccountantDetails(charteredAccountantId: number): void { // Changed method name
    this.loading = true;  // Show spinner before data load
    this.charteredAccountantService.getCharteredAccountantDetails(charteredAccountantId).subscribe( // Changed service call
      (data: { body: any }) => {
        this.charteredAccountantDetails = data.body || []; // Changed variable name
        localStorage.setItem('CharteredAccountantDetails', JSON.stringify(this.charteredAccountantDetails));  // Store data in localStorage
        this.loading = false;  // Hide spinner after data is loaded
      },
      (error: any) => {
        this.loading = false;  // Hide spinner on error
      }
    );
  }

  toggleBookingFormVisibility(): void {
    this.bookingFormVisible = !this.bookingFormVisible;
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
