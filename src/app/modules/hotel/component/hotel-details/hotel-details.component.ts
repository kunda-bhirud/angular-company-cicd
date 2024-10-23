import { Component, Input, OnInit } from '@angular/core';
import { HotelService } from '../../services/hotel.service';
import { ActivatedRoute } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-hotel-details', 
  standalone: true,
  imports: [CommonModule],
  templateUrl: './hotel-details.component.html', // Update template name
  styleUrls: ['./hotel-details.component.css'] // Update style name
})
export class HotelDetailsComponent implements OnInit { // Update class name
  hotelDetails: any[] = []; // Update variable name
  bookingFormVisible: boolean = false;
  loading: boolean = true; // Add loading variable for spinner
  selectedHotel: any;

  constructor(
    private route: ActivatedRoute,
    private hotelService: HotelService // Update service variable
  ) { }

  parseServices(servicesString: string): string[] {
    return servicesString ? servicesString.split(',') : [];
  }

  ngOnInit(): void {
    const hotelId = 4; // You can change this to fetch dynamically if needed
    this.getHotelDetails(hotelId); // Update method call
    this.hotelService.selectedHotel$.subscribe((hotel: any) => { 
      this.selectedHotel = hotel;});
  }

  getHotelDetails(hotelId: number): void { // Update method name
    this.loading = true; // Show spinner before data load
    this.hotelService.getHotelDetails(hotelId).subscribe( // Update service method
      (data: { body: any }) => {
        this.hotelDetails = data.body || []; // Update variable name
        localStorage.setItem('HotelDetails', JSON.stringify(this.hotelDetails)); // Store data in localStorage
        this.loading = false; // Hide spinner after data is loaded
        console.log('Hotel Details:', this.hotelDetails); // Update console log
      },
      (error: any) => {
        console.error('Error fetching hotel details:', error); // Update error log
        this.loading = false; // Hide spinner on error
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


