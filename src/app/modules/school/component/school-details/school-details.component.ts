import { Component, Input, OnInit, OnDestroy } from '@angular/core';
import { SchoolService } from '../../service/school.service';
import { ActivatedRoute } from '@angular/router';
import { CommonModule } from '@angular/common';

import { UserType, ApiResponse } from '../../school-interface';
import { HostListener } from '@angular/core';

@Component({
  selector: 'app-school-details',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './school-details.component.html',
  styleUrls: ['./school-details.component.css']
})
export class SchoolDetailsComponent implements OnInit, OnDestroy {

  schoolDetails: UserType[] = [];
  schoolId: number | undefined;
  bookingFormVisible = false;
  loading = true;
  slideIndex = 0;


  schoolImages: string[] = [];
  selectedSchool: any;
carouselImages: string[] = [];
currentSlideIndex = 0;

  currentIndexes: Record<number, number> = {};

  // ✅ FIX: interval reference to prevent memory leak
  private slideInterval: any;

  constructor(
    private route: ActivatedRoute,
    private schoolService: SchoolService
  ) {}

  fallbackImages: { url: string }[] = [
    { url: 'https://dwgyu36up6iuz.cloudfront.net/heru80fdn/image/upload/c_fill,d_placeholder_architecturaldigest.png,fl_progressive,g_face,h_1080,q_80,w_1920/v1511988618/architecturaldigest_Most-Beautiful-Public-High-Schools-in-America.jpg?mbid=social_retweet' },
    { url: 'https://images.unsplash.com/photo-1495727034151-8fdc73e332a8?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTh8fHNjaG9vbHxlbnwwfHwwfHx8MA%3D%3D' },
    { url: 'https://plus.unsplash.com/premium_photo-1681297117877-00d5ee51c156?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NXx8c2Nob29sJTIwY2xhc3Nyb29tc3xlbnwwfHwwfHx8MA%3D%3D' }
  ];

  htmlFallbackImages: string[] = [
    'https://thumbs.dreamstime.com/b/young-female-teacher-student-front-green-board-259551788.jpg',
    'https://img.freepik.com/premium-photo/kids-practicing-social-distancing-classroom-setting_1240525-88172.jpg',
    'https://thumbs.dreamstime.com/b/cute-pupils-reading-library-elementary-school-50495346.jpg',
    'https://plus.unsplash.com/premium_photo-1661767552224-ef72bb6b671f'
  ];

  parseServices(input: string | string[] | undefined): string[] {
    if (Array.isArray(input)) return input;
    return input ? input.split(',') : [];
  }

  getHtmlImages(): string[] {
    const apiImages = this.schoolDetails.flatMap(school =>
      [school.image1, school.image2, school.image3,school.image4]
        .filter((img): img is string => typeof img === 'string' && img.length > 0)
    );

    return apiImages.length ? apiImages : this.htmlFallbackImages;
  }

 prepareImages() {
  if (!this.selectedSchool) {
    this.carouselImages = this.fallbackImages.map(f => f.url);
    return;
  }

  const imgs = [
    this.selectedSchool.image1,
    this.selectedSchool.image2,
    this.selectedSchool.image3
  ].filter((img): img is string => !!img);

  this.carouselImages = imgs.length
    ? imgs
    : this.fallbackImages.map(f => f.url);

  this.currentSlideIndex = 0; // ✅ reset
}


  onHtmlImageError(event: Event, index: number) {
    const image = event.target as HTMLImageElement;
    image.src = this.htmlFallbackImages[index % this.htmlFallbackImages.length];
  }

 

  ngOnInit() {

  // 1️⃣ load back page cache
  const cachedSchool = localStorage.getItem('selectedSchool');
  if (cachedSchool) {
    this.selectedSchool = JSON.parse(cachedSchool);
    this.schoolDetails = [this.selectedSchool];
    this.prepareImages();
  }

  // 2️⃣ ALWAYS fetch details API
  this.route.paramMap.subscribe(params => {
    const id = Number(params.get('id'));
    if (id) {
      this.getSchoolDetails(id);
    }
  });

  // 3️⃣ carousel interval
// carousel interval
this.slideInterval = setInterval(() => {
  if (!this.carouselImages.length) return;

  this.currentSlideIndex =
    (this.currentSlideIndex + 1) % this.carouselImages.length;

  // ⭐ add this line
  this.currentIndex = this.currentSlideIndex;

}, 3000);
  }

isDesktop = window.innerWidth >= 768;

@HostListener('window:resize')
onResize() {
  this.isDesktop = window.innerWidth >= 768;
}

  ngOnDestroy(): void {
    // ✅ FIX 4: clear interval to stop state mutation
    if (this.slideInterval) {
      clearInterval(this.slideInterval);
    }
  }

  onSchoolImageError(event: Event, index: number) {
    const imgEl = event.target as HTMLImageElement;
    imgEl.src = this.fallbackImages[index % this.fallbackImages.length].url;
  }

  showSlides() {
    const slides = document.getElementsByClassName("mySlides") as HTMLCollectionOf<HTMLElement>;
    for (let i = 0; i < slides.length; i++) {
      slides[i].classList.remove("active");
    }
    this.slideIndex++;
    if (this.slideIndex > slides.length) {
      this.slideIndex = 1;
    }
    slides[this.slideIndex - 1].classList.add("active");
    setTimeout(() => this.showSlides(), 3000);
  }

getSchoolDetails(schoolId: number) {
  this.schoolService.getSchoolDetails(schoolId).subscribe(
    (res: ApiResponse) => {

      if (!res.body || res.body.length === 0) {
        this.loading = false;
        return;
      }

      const details = res.body[0];

      // ✅ MERGE instead of overwrite
      this.selectedSchool = {
        ...this.selectedSchool,   // back page data
        ...details                // details page data
      };

      this.schoolDetails = [this.selectedSchool];

      // ✅ update merged cache
      localStorage.setItem(
        'selectedSchool',
        JSON.stringify(this.selectedSchool)
      );

      this.prepareImages();
      this.loading = false;
    },
    () => (this.loading = false)
  );
}


  toggleBookingFormVisibility() {
    this.bookingFormVisible = !this.bookingFormVisible;
  }

  @Input() images: { url: string }[] = [
    { url: 'https://s3.amazonaws.com/s3hardwareinfo/image1.jpg' },
    { url: 'https://s3.amazonaws.com/s3hardwareinfo/image2.jpg' },
    { url: 'https://s3.amazonaws.com/s3hardwareinfo/image.jpg' }
  ];

  currentIndex = 0;

  goToImage(index: number) {
    if (!this.selectedSchool) return;
    this.currentIndexes[this.selectedSchool.id] = index;
  }

  nextImage() {
    this.currentIndex = (this.currentIndex + 1) % this.images.length;
  }

  prevImage() {
    this.currentIndex =
      (this.currentIndex - 1 + this.images.length) % this.images.length;
  }

  getSchoolImages(school?: UserType): string[] {
    const targetSchool = school ?? this.selectedSchool;

    if (!targetSchool) {
      return this.fallbackImages.map(img => img.url);
    }

    if (this.currentIndexes[targetSchool.id] === undefined) {
      this.currentIndexes[targetSchool.id] = 0;
    }

    const apiImages = [
      targetSchool.image1,
      targetSchool.image2,
      targetSchool.image3
    ].filter((img): img is string => typeof img === 'string' && img.length > 0);

    return apiImages.length
      ? [...apiImages]
      : this.fallbackImages.map(img => img.url);
  }

  getFallbackImage(event: Event, index: number) {
    const target = event.target as HTMLImageElement;
    target.src = this.fallbackImages[index % this.fallbackImages.length].url;
  }

  openWhatsAppChat(whatsappNumber: string): void {
    window.open(`https://wa.me/${whatsappNumber}`, '_blank');
  }

  makePhoneCall(contactNumber: string): void {
    window.location.href = `tel:${contactNumber}`;
  }

  getDetailImages(): string[] {
    if (!this.selectedSchool) {
      return this.fallbackImages.map(f => f.url);
    }

    const apiImages = [
      this.selectedSchool.image1,
      this.selectedSchool.image2,
      this.selectedSchool.image3
    ].filter((img): img is string => typeof img === 'string' && img.length > 0);

    return apiImages.length
      ? apiImages
      : this.fallbackImages.map(f => f.url);
  }
}


