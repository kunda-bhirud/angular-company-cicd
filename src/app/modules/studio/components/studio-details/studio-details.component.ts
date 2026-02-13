import { Component, Input, OnInit } from '@angular/core';
import { StudioService } from '../../services/studio.service';
import { ActivatedRoute } from '@angular/router';
import { BehaviorSubject } from 'rxjs';
import { UserType, ApiResponse } from '../../studio-interface';

@Component({
  selector: 'app-studio-details',
  templateUrl: './studio-details.component.html',
  styleUrls: ['./studio-details.component.css']
})
export class StudioDetailsComponent implements OnInit {

  /**
   * Holds details of the studio, fetched from the API.
   * Consider this as an immutable object after initialization.
   */
  
  studioDetails: UserType[] = []; 
  slideIndex = 0;
  /** 
   * Controls the visibility of the booking form.
   * Initially, the booking form is hidden.
   */
  bookingFormVisible = false;
private listStudioBackup: UserType | undefined;

  /**
   * Loading indicator to show data fetching status.
   * Initially set to true until the data is loaded.
   */
  loading = true;
fallbackImages: string[] = [
  'assets/studio5.jpg',
  'assets/studio2.jpg',
  'assets/studio3.jpg'
];

studioImages: string[]=[];
  /**
   * Stores the currently selected studio details.
   * This is updated based on the selected studio observable.
   */
  selectedStudio: UserType | undefined = undefined;

  constructor(
    private route: ActivatedRoute,
    private studioService: StudioService
  ) { }

  /**
   * Parses a comma-separated string of services into an array.
   * This method does not mutate the original input.
   * @param servicesString - A string of services separated by commas.
   * @returns An array of service names.
   */
  parseServices(servicesString: string): string[] {
    return servicesString ? servicesString.split(/[.,]/).filter(Boolean) : [];
  }

  /**
   * Lifecycle hook to initialize component. 
   * Fetches studio details and subscribes to selected studio observable.
   */
ngOnInit(): void {
   this.studioImages = this.fallbackImages.slice();
  const id = Number(this.route.snapshot.paramMap.get('id'));
  if (!id) return;

  this.loading = true;

  // 1️⃣ Try BehaviorSubject for instant data
  this.studioService.selectedStudio$.subscribe(studio => {
    if (studio && studio.id === id) {
      this.selectedStudio = { ...studio };
      this.listStudioBackup = { ...studio };
      this.studioDetails = [studio];
      this.prepareImages();
      this.loading = false;
    }
  });

  // 2️⃣ Fallback: read from localStorage (refresh-safe)
  if (!this.selectedStudio) {
    const saved = localStorage.getItem('selectedStudio');
if (saved) {
  const studio: UserType = JSON.parse(saved);
  if (studio.id === id) {
    this.selectedStudio = { ...studio };
    this.listStudioBackup = { ...studio };
    this.studioDetails = [studio];
    this.prepareImages();   // ✅ ensure images are built
    this.loading = false;
  }
}

  }

  // 3️⃣ Always fetch fresh data from API
  this.getStudioDetails(id);
}



currentIndex = 0;

prepareImages() {
  if (!this.selectedStudio) {
    this.studioImages = this.fallbackImages.slice(); // always use fallback
    return;
  }

  let images: string[] = [];

  if (this.selectedStudio.image1) images.push(this.selectedStudio.image1);
  if (this.selectedStudio.image2) images.push(this.selectedStudio.image2);
  if (this.selectedStudio.image3) images.push(this.selectedStudio.image3);

  const anyStudio = this.selectedStudio as any;
  if (Array.isArray(anyStudio.images)) images = [...images, ...anyStudio.images];
  if (Array.isArray(anyStudio.photos)) images = [...images, ...anyStudio.photos];
  if (anyStudio.image) images.push(anyStudio.image);
  if (anyStudio.thumbnail) images.push(anyStudio.thumbnail);
  if (anyStudio.cover) images.push(anyStudio.cover);

  images = images.filter(Boolean);
  images = [...new Set(images)];

  this.studioImages = images.length ? images : this.fallbackImages.slice();

  // reset index to show first image
  this.currentIndex = 0;

  console.log("FINAL CAROUSEL:", this.studioImages);
}






nextImage() {
  if (!this.studioImages.length) return;
  this.currentIndex = (this.currentIndex + 1) % this.studioImages.length;
}



ngAfterViewInit() {
  setInterval(() => this.nextImage(), 3000);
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
   * Fetches studio details based on the provided studio ID.
   * This method assumes that studio details are immutable once fetched.
   * @param studioId - The ID of the studio whose details need to be fetched.
   */
getStudioDetails(studioId: number) {
  this.loading = true;

  this.studioService.getStudioDetails(studioId).subscribe(
    (data: ApiResponse) => {
      const parsedBody = typeof data.body === 'string' ? JSON.parse(data.body) : data.body;
      const apiStudio = Array.isArray(parsedBody) ? parsedBody[0] : parsedBody;

      this.selectedStudio = {
        ...this.listStudioBackup,
        ...apiStudio
      };

      if (this.selectedStudio) {
        this.studioDetails = [this.selectedStudio];
        // ✅ Save to localStorage for refresh safety
        localStorage.setItem('selectedStudio', JSON.stringify(this.selectedStudio));
      }

      this.prepareImages();
      this.loading = false;

      // Optionally update BehaviorSubject for other components
      // this.studioService._selectedStudio.next(this.selectedStudio);
    },
    () => {
      this.loading = false;
    }
  );
}








  /**
   * Toggles visibility of the booking form.
   * This function assumes that the visibility state should not be mutated directly by other components.
   */
  toggleBookingFormVisibility() {
    this.bookingFormVisible = !this.bookingFormVisible;
  }

  /**
   * Input property for image gallery.
   * This array of images is immutable by default.
   */
  @Input() images: { url: string }[] = [
    { url: 'https://s3.amazonaws.com/s3hardwareinfo/image1.jpg' },
    { url: 'https://s3.amazonaws.com/s3hardwareinfo/image2.jpg' },
    { url: 'https://s3.amazonaws.com/s3hardwareinfo/image.jpg' }
  ];

  /**
   * Keeps track of the current image index in the gallery.
   * The index is considered immutable after it has been updated.
   */


  /**
   * Navigates to a specific image in the gallery based on the index provided.
   * @param index - The index of the image to be displayed.
   */
  goToImage(index: number){
    this.currentIndex = index;
  }

  /**
   * Moves to the previous image in the gallery, cycling back to the last image if at the beginning.
   */
prevImage(){
  this.currentIndex =
    (this.currentIndex - 1 + this.studioImages.length) % this.studioImages.length;
}

}
