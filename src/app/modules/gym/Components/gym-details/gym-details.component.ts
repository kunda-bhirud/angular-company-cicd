import { Component, Input, OnInit, TemplateRef, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';

import { GymUser, GymApiResponse } from '../../gym-interface';
import { GymService } from '../../services/gym.service';


@Component({
  selector: 'app-gym-details',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './gym-details.component.html',
  styleUrls: ['./gym-details.component.css']
})

export class GymDetailsComponent implements OnInit {
  gymDetails: GymUser[] = [];
  pagedSections: GymUser[] = [];
  bookingFormVisible: boolean = false;
  @ViewChild('errorDialog') errorDialog!: TemplateRef<string>;
  errorMessage: string = '';
  loading: boolean = true;
  uploadedImages: string[] = [];
  successMessage: string = '';
  selectedGym: GymUser | undefined = undefined;
  slideIndex = 0;

  constructor(private gymService: GymService) { }
  parseServices(servicesString: string): string[] {
    return JSON.parse(servicesString);
  }
  GymDetails(): void {
    this.getGymDetails(1);
  }

  ngOnInit() {
    this.getGymDetails(1);
    this.gymService.selectedGym$.subscribe((gym) => {
      this.selectedGym = gym;
      this.showSlides();
    });
  }

  showSlides() {
    const slides = document.getElementsByClassName("mySlides") as HTMLCollectionOf<HTMLElement>;
    for (let i = 0; i < slides.length; i++) {
      slides[i].style.display = "none";  
    }
    this.slideIndex++;
    if (this.slideIndex > slides.length) { this.slideIndex = 1; }    
    slides[this.slideIndex - 1].style.display = "block";  
    setTimeout(() => this.showSlides(), 3000); // Change image every 3 seconds
  }

  toggleBookingFormVisibility() {
    this.bookingFormVisible = !this.bookingFormVisible;
  }

  getGymDetails(gymId: number) {
    this.gymService.getGymDetails(gymId).subscribe(
      (response: GymApiResponse) => {
        if (response && response.body) {
          this.gymDetails = response.body.map((item: any) => {
            return {
              ...item,
              /**Use split instead of JSON.parse */
              offered_services: item.offered_services.split(','),
              facilities: item.facilities.split(',')

            };
          });
          localStorage.setItem('gymDetails', JSON.stringify(this.gymDetails));
        } else {
        }
        this.loading = false;
      },
      (error: string) => {
        this.errorMessage = 'Error fetching trader services by category. Please try again later.';
        this.loading = false;
        /* this.showErrorDialog(this.errorMessage);*/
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

