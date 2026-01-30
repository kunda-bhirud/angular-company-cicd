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
  bookingFormVisible = false;
  loading = true; 
  slideIndex = 0;
  selectedSchool: UserType | undefined = undefined;
  currentIndexes: Record<number, number> = {};
  constructor(
    private route: ActivatedRoute,
    private schoolService: SchoolService
  ) { }
fallbackImages: { url: string }[] = [
    { url: 'https://dwgyu36up6iuz.cloudfront.net/heru80fdn/image/upload/c_fill,d_placeholder_architecturaldigest.png,fl_progressive,g_face,h_1080,q_80,w_1920/v1511988618/architecturaldigest_Most-Beautiful-Public-High-Schools-in-America.jpg?mbid=social_retweet' },
    { url: 'https://images.unsplash.com/photo-1495727034151-8fdc73e332a8?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTh8fHNjaG9vbHxlbnwwfHwwfHx8MA%3D%3D' },
    { url: 'https://plus.unsplash.com/premium_photo-1681297117877-00d5ee51c156?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NXx8c2Nob29sJTIwY2xhc3Nyb29tc3xlbnwwfHwwfHx8MA%3D%3D' }
  ];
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
  this.route.paramMap.subscribe(params => {
    const schoolId = Number(params.get('id'));

    if (schoolId) {
      this.getSchoolDetails(schoolId);
    }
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
    /**
   * Fetches school details based on the provided school ID.
   * 
   * @param schoolId - The unique identifier for the school to fetch details.
   */
 getSchoolDetails(schoolId: number) {
  const cacheKey = `schoolDetails_${schoolId}`;
  const cached = localStorage.getItem(cacheKey);

  if (cached) {
    this.schoolDetails = JSON.parse(cached);
    this.loading = false;
    return;
  }

  this.loading = true;
  this.schoolService.getSchoolDetails(schoolId).subscribe(
    (data: ApiResponse) => {
      this.schoolDetails = data.body || [];
      localStorage.setItem(cacheKey, JSON.stringify(this.schoolDetails));
      this.loading = false;
    },
    () => this.loading = false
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
  if (!this.selectedSchool) return;

  this.currentIndexes[this.selectedSchool.id] = index;
}


   /** Advances to the next image in the carousel. */
  nextImage() {
    this.currentIndex = (this.currentIndex + 1) % this.images.length;
  }
    /** Returns to the previous image in the carousel. */
  prevImage() {
    this.currentIndex = (this.currentIndex - 1 + this.images.length) % this.images.length;
  }
  getSchoolImages(school: UserType): string[] {
  if (this.currentIndexes[school.id] === undefined) {
    this.currentIndexes[school.id] = 0;
  }

  const apiImages: string[] = [school.image1, school.image2, school.image3]
    .filter((img): img is string => typeof img === 'string' && img.length > 0);

  return apiImages.length
    ? [...apiImages] // NEW array → Angular detects change
    : this.fallbackImages.map(img => img.url);
}
getFallbackImage(event: Event, index: number) {
  const target = event.target as HTMLImageElement;
  target.src = this.fallbackImages[index % this.fallbackImages.length].url;
}
  openWhatsAppChat(whatsappNumber: string): void {
    const whatsappUrl = `https://wa.me/${whatsappNumber}`;
    window.open(whatsappUrl, '_blank');
  }

   /**
   * Initiates a phone call to the specified contact number.
   * @param contactNumber - The phone number to call.
   */
  makePhoneCall(contactNumber: string): void {
    const phoneUrl = `tel:${contactNumber}`;
    window.location.href = phoneUrl;
  }
}
