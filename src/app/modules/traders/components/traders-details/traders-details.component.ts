import { Component, OnInit, TemplateRef, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';

import { TradersService } from '../../services/traders.service';
import { ITraders, ITradApiResponse } from '../../traders.interface';

@Component({
  selector: 'app-traders-details',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './traders-details.component.html',
  styleUrls: ['./traders-details.component.css']
})
export class TradersDetailsComponent implements OnInit {
  traderDetails: ITraders[] = [];  // Initialize as an empty array
  pagedSections: ITraders[] = []; 
  bookingFormVisible: boolean = false;
  @ViewChild('errorDialog') errorDialog!: TemplateRef<any>;
  errorMessage: string = '';
  loading: boolean = true;
  selectedTrader: ITraders | undefined = undefined;
  uploadedImages: string[] = [];
  successMessage: string = ''; 
  traderServices: string[] = [];
  paymentMethods: string[] = [];
  myIndex: number = 0;
  slideIndex = 0;

  constructor(private tradersService: TradersService) {}

  parseServices(servicesString: string): string[] {
    return JSON.parse(servicesString);
  }

  ngOnInit()
  {
    this.getTraderDetails(1);
    this.tradersService.selectedTrader$.subscribe((trader) => {
      this.selectedTrader = trader;
      this.carousel();
      const servicesString = 'ServiceA,ServiceB';
      const paymentString = 'Cash,Credit Card, Mobile Payment';
      this.traderServices = servicesString.split(',').map(s => s.trim());
      this.paymentMethods = paymentString.split(',').map(s => s.trim());

    });
  }
  carousel() {
    throw new Error('Method not implemented.');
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
  toggleBookingFormVisibility()
   {
    this.bookingFormVisible = !this.bookingFormVisible;
  }

  getTraderDetails(traderId: number)
   {
    this.loading = true;
    this.tradersService.getTraderDetails(traderId).subscribe(
      (response: ITradApiResponse) => {
        if (response && response.body) {
          this.traderDetails = response.body.map((item) => ({
            ...item,
            offered_services: Array.isArray(item.offered_services)
              ? item.offered_services
              : (typeof item.offered_services === 'string'
                  ? JSON.parse(item.offered_services)
                  : []),
            mode_of_payment: Array.isArray(item.mode_of_payment)
              ? item.mode_of_payment
              : (typeof item.mode_of_payment === 'string'
                  ? JSON.parse(item.mode_of_payment)
                  : []),
          }));
          
          localStorage.setItem('trader', JSON.stringify(this.traderDetails));  
        } else {
        }
        this.loading = false;
      },
      (error: string) => {
        this.errorMessage = 'Error fetching trader services by category. Please try again later.';
        this.loading = false;
      }
    );
}



  

  // This method handles the file input change event
  onFileChange(event: Event) {
    const input = event.target as HTMLInputElement;

    if (input.files) {
      const files = Array.from(input.files);
      this.uploadedImages = []; // Clear the array for new uploads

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
  
 
}
