import { Component, Input, OnInit } from '@angular/core';
import { HotelService } from '../../services/hotel.service';
import { ActivatedRoute } from '@angular/router';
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
  hotelDetails: UserType[] = []; // Update variable name
  pagedSections: UserType[] = [];
  bookingFormVisible: boolean = false;
  loading: boolean = true; // Add loading variable for spinner
  selectedHotel: UserType | undefined = undefined;
  errorMessage: string | undefined;

  constructor(
    private hotelService: HotelService ) { }

  parseServices(servicesString: string): string[] {
    return JSON.parse(servicesString);
  }
  ngOnInit(): void {
    this.getHotelDetails(1); // Update method call
    this.hotelService.selectedHotel$.subscribe((hotel) => { 
      this.selectedHotel = hotel;});
  }

  getHotelDetails(hotelId: number): void { // Update method name
    this.hotelService.getHotelDetails(hotelId).subscribe( // Update service method
      (response:  ApiResponse) => {
        if (response && response.body) {
          this.hotelDetails = response.body.map((item: any) => {
            return {
              ...item,
              offered_services: item.offered_services.split(',') , // Use split instead of JSON.parse
              facilities: item.facilities.split(',')
            
            };
          });
          localStorage.setItem('gymDetails', JSON.stringify(this.hotelDetails));
          console.log('Gym Details:', this.hotelDetails[0]?.offered_services);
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
  
  
       
  toggleBookingFormVisibility(): void {
    this.bookingFormVisible = !this.bookingFormVisible;
  }

  hotel = {
    hotel_name: '',
    year_of_establishment: '',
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