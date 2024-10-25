import { Component, Input, OnInit, TemplateRef, ViewChild } from '@angular/core';
import { TradersService } from '../../services/traders.service';
import { ActivatedRoute } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
@Component({
  selector: 'app-traders-details',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './traders-details.component.html',
  styleUrls: ['./traders-details.component.css']
})
export class TradersDetailsComponent implements OnInit {
  traderDetails: any[] = [];  // Initialize as an empty array
  pagedSections: any[] = []; 
  bookingFormVisible: boolean = false;
  @ViewChild('errorDialog') errorDialog!: TemplateRef<any>;
  errorMessage: string = '';
  dialog: any;
  loading: boolean = true;
  selectedTrader: any;
  uploadedImages: string[] = []; // Array to hold the URLs of uploaded images
  successMessage: string = ''; // Message to display upon successful upload

  constructor(private route: ActivatedRoute, private tradersService: TradersService) {}

  parseServices(servicesString: string): string[] {
    return JSON.parse(servicesString);
  }

  ngOnInit(): void {
    this.getTraderDetails(1);
    this.tradersService.selectedTrader$.subscribe((trader) => {
      this.selectedTrader = trader;
    });
  }

  toggleBookingFormVisibility(): void {
    this.bookingFormVisible = !this.bookingFormVisible;
  }

  // getTraderDetails(traderId: number): void {
  //   this.tradersService.getTraderDetails(traderId).subscribe(
  //     (response: { body: any; }) => {
  //       if (response && response.body) {
  //         this.traderDetails = response.body.map((item: any) => {
  //           // Parse JSON string fields like offered_services and mode_of_payment
  //           return {
  //             ...item,
  //             offered_services: JSON.parse(item.offered_services),  // Parse offered_services
  //             mode_of_payment: JSON.parse(item.mode_of_payment)      // Parse mode_of_payment
  //           };
  //         });
  //         localStorage.setItem('traderDetails', JSON.stringify(this.traderDetails));  // Store in localStorage
  //         console.log('Trader Details:', this.traderDetails[0]?.offered_services);
  //       } else {
  //         console.error('No data found');
  //       }
  //       this.loading = false;
  //     },
  //     (error: any) => {
  //       console.error('Error fetching trader services by category:', error);
  //       this.errorMessage = 'Error fetching trader services by category. Please try again later.';
  //       this.loading = false;
  //       this.showErrorDialog(this.errorMessage);
  //     }
  //   );
  // }
  
  getTraderDetails(traderId: number): void {
    this.loading = true;
    this.tradersService.getTraderDetails(traderId).subscribe(
      (data: { body: any[] }) => {
        if (data.body && data.body.length > 0) {
          const item = data.body[0];
  
          // Parse and assign fields to traderDetails
          this.traderDetails = [{
            ...item,
            offered_services: item.offered_services ? item.offered_services.replace(/"/g, '').split(/,\s*/) : [], // Split by comma and remove quotes
            mode_of_payment: item.mode_of_payment ? item.mode_of_payment.replace(/"/g, '').split(/,\s*/) : [], // Split by comma and remove quotes
          }];
  
          // Store details in localStorage and log for verification without double quotes
          localStorage.setItem('traderDetails', JSON.stringify(this.traderDetails));
          console.log('Trader Details (without quotes):', this.traderDetails[0]?.offered_services, this.traderDetails[0]?.mode_of_payment);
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
  
 
}
