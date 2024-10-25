import { Component, Input, OnInit, TemplateRef, ViewChild } from '@angular/core';
import { GymService } from '../../services/gym.service';
import { ActivatedRoute } from '@angular/router';
import { CommonModule } from '@angular/common';


@Component({
  selector: 'app-gym-details',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './gym-details.component.html',
  styleUrls: ['./gym-details.component.css']
})
export class GymDetailsComponent implements OnInit {
  gymDetails: any[] = [];  // Initialize as an empty array
  pagedSections: any[] = []; 
  bookingFormVisible: boolean = false;
  @ViewChild('errorDialog') errorDialog!: TemplateRef<any>;
  errorMessage: string = '';
  dialog: any;
  loading: boolean = true;
  uploadedImages: string[] = []; // Array to hold the URLs of uploaded images
  successMessage: string = ''; // Message to display upon successful upload
  selectedGym: any;
  
  constructor(private route: ActivatedRoute, private gymService: GymService) {}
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
      (response: { body: any; }) => {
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
      (error: any) => {
        console.error('Error fetching trader services by category:', error);
        this.errorMessage = 'Error fetching trader services by category. Please try again later.';
        this.loading = false;
        this.showErrorDialog(this.errorMessage);
      }
    );
  }
  




  showErrorDialog(errorMessage: string): void {
    this.dialog.open(this.errorDialog, {
      data: { message: errorMessage },
    });
  }
 

  closeErrorDialog(): void {
    this.dialog.closeAll();
  }
   // This method handles the file input change event
   onFileChange(event: Event): void {
    const input = event.target as HTMLInputElement;

    if (input.files) {
      const files = Array.from(input.files);
      this.uploadedImages = []; // Clear the array for new uploads

      files.forEach(file => {
        const reader = new FileReader();
        reader.onload = (e: any) => {
          this.uploadedImages.push(e.target.result); // Add the uploaded image URL to the array
          this.successMessage = 'Photo uploaded successfully!'; // Set success message
        };
        reader.readAsDataURL(file); // Convert the file to base64 string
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

