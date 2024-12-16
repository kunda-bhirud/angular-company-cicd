import { Component, Input, OnInit } from '@angular/core';
import { SchoolService } from '../../service/school.service';
import { ActivatedRoute } from '@angular/router';
import { CommonModule } from '@angular/common';

import { UserType,ApiResponse } from '../../school-interface';

@Component({
  selector: 'app-school-details',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './school-details.component.html',
  styleUrls: ['./school-details.component.css']
})
export class SchoolDetailsComponent implements OnInit {
  schoolDetails: UserType[] = [];
  bookingFormVisible: boolean = false;
  loading: boolean = true; 
  slideIndex = 0;
  selectedSchool: UserType | undefined = undefined;

  constructor(
    private route: ActivatedRoute,
    private schoolService: SchoolService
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
   * Lifecycle hook that initializes the component by fetching school details
   * and subscribing to selected school updates.
   */
  ngOnInit(): void {
    const schoolId = 1;  // You can change this to fetch dynamically if needed
    this.getSchoolDetails(schoolId);
    this.schoolService.selectedSchool$.subscribe((school) => { 
      this.selectedSchool = school;});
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
   * Fetches school details based on the provided school ID.
   * 
   * @param schoolId - The unique identifier for the school to fetch details.
   */
  getSchoolDetails(schoolId: number){
    this.loading = true;  // Show spinner before data load
    this.schoolService.getSchoolDetails(schoolId).subscribe(
      (data: ApiResponse) => {
        this.schoolDetails = data.body || [];
        localStorage.setItem('SchoolDetails', JSON.stringify(this.schoolDetails));  // Store data in localStorage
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
