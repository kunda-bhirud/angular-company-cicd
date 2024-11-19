import { Component, Input, OnInit } from '@angular/core';
import { HotelService } from '../../services/hotel.service';
import { CommonModule } from '@angular/common';
import { UserType,ApiResponse } from '../../hotel-interface';

@Component({
  selector: 'app-hotel-details', 
  standalone: true,
  imports: [CommonModule],
  templateUrl: './hotel-details.component.html', // Update template name
  styleUrls: ['./hotel-details.component.css'] // Update style name
})
export class HotelDetailsComponent implements OnInit { // Update class name
  gymDetails: UserType[] = []; 
  pagedSections: UserType[] = []; 
  bookingFormVisible: boolean = false;
  // @ViewChild('errorDialog') errorDialog!: TemplateRef<string>;
  errorMessage: string = '';
  loading: boolean = true;
  uploadedImages: string[] = []; 
  successMessage: string = ''; 
  selectedGym: UserType|undefined = undefined;
  
  
  constructor(private gymService: HotelService) {}
  parseServices(servicesString: string): string[] {
    return JSON.parse(servicesString);
  }

  
  ngOnInit(): void {
    this. getGymDetails(1);
    this.gymService.selectedGym$.subscribe((gym) => {
        this.selectedGym = gym;
    });
}

  toggleBookingFormVisibility(): void {
    this.bookingFormVisible = !this.bookingFormVisible;
  }

  getGymDetails(gymId: number): void {
    this.gymService.getGymDetails(gymId).subscribe(
      (response: ApiResponse) => {
        if (response && response.body) {
          this.gymDetails = response.body.map((item: any) => {
            return {
              ...item,
              offered_services: item.offered_services.split(',') , // Use split instead of JSON.parse
              facilities: item.facilities.split(',')
            
            };
          });
          localStorage.setItem('gymDetails', JSON.stringify(this.gymDetails));
          console.log('Gym Details:', this.gymDetails[0]?.offered_services);
        } else {
          console.error('No data found');
        }
        this.loading = false;
      },
      (error: string) => {
        console.error('Error fetching trader services by category:', error);
        this.errorMessage = 'Error fetching trader services by category. Please try again later.';
        this.loading = false;
        // this.showErrorDialog(this.errorMessage);
      }
    );
  }
  
  
   onFileChange(event: Event): void {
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

