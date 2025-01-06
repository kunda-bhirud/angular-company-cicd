import { Component, Input, OnInit, TemplateRef, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';

import { BikeService } from '../../Services/bike.service';
import {  IBikeUser, IApiResponse} from '../../bike-interfaces';
import { FormsModule } from '@angular/forms';


@Component({
  selector: 'app-bike-details',
  standalone: true,
  imports: [CommonModule,FormsModule],
  templateUrl: './bike-details.component.html',
  styleUrls: ['./bike-details.component.css']
})

/**
 * BikeDetailsComponent displays details of a specific bike service provider.
 * Fetches and displays data from the BikeService, with optional features like
 * booking form visibility toggle, image carousel, and file upload for images.
 */
export class BikeDetailsComponent implements OnInit {
bikeDetails: IBikeUser[] = [];  
pagedSections: IBikeUser[] = []; 
bookingFormVisible: boolean = false;
@ViewChild('errorDialog') errorDialog!: TemplateRef<string>;
errorMessage: string = '';
loading: boolean = true;
uploadedImages: string[] = []; 
successMessage: string = ''; 
selectedBike: IBikeUser| undefined = undefined;
j: any;

mode_of_payment: any;
myIndex: number = 0;

  /**
   * Initializes component dependencies.
   * @param bikeService - Service to manage bike data fetching and updates
   */
constructor(private bikeService: BikeService) {}

  /**
   * Parses a string containing services and returns an array of service names.
   * @param servicesString - String containing services data in JSON or CSV format
   * @returns Array of service names
   */
parseServices(servicesString: string): string[] {
  return JSON.parse(servicesString);
}
BikeDetails(): void{
this.getBikeDetails(2);
}
ngOnInit()
{
  this.getBikeDetails(2);
  this.bikeService.selectedBike$.subscribe((bike) => 
    {
      this.selectedBike = bike;
    });
    this.carousel();
}



carousel(): void {
  const slides: HTMLCollectionOf<HTMLElement> = document.getElementsByClassName('mySlides') as HTMLCollectionOf<HTMLElement>;
  for (let i = 0; i < slides.length; i++) {
    slides[i].style.display = 'none';
  }
  this.myIndex++;
  if (this.myIndex > slides.length) { this.myIndex = 1; }
  slides[this.myIndex - 1].style.display = 'block';
  setTimeout(() => this.carousel(), 2000); // Change image every 2 seconds
}

toggleBookingFormVisibility() {
  this.bookingFormVisible = !this.bookingFormVisible;
}

 /**
  * Fetches details for a specific bike service by category ID.
 * @param paintId - Category ID of the bike service
 */
getBikeDetails(paintId: number) 
{
  this.bikeService.getBikeDetails(paintId).subscribe(
    (response: IApiResponse) => {
      if (response && response.body) {
        this.bikeDetails = response.body.map((item) => {
          return {
            ...item,
            offered_services: this.parseArray(item.offered_services),
            facilities: this.parseArray(item.facilities),
          };
        });
        
        localStorage.setItem('bikeDetails', JSON.stringify(this.bikeDetails));  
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

  /**
   * Parses data as an array, handling both JSON and CSV formats.
   * @param data - Data string to be parsed
   * @returns Parsed array of data items
   */
parseArray(data: any): string[] {
  if (Array.isArray(data)) {
    return data;
  } else if (typeof data === 'string') {
    try {
      return JSON.parse(data);
    } catch {
      return data.split(','); 
    }
  }
  return []; 
}
onFileChange(event: Event) {
  const input = event.target as HTMLInputElement;

  if (input.files) {
    const files = Array.from(input.files);
    this.uploadedImages = []; // Clear the array for new uploads

    files.forEach(file => {
      const reader = new FileReader();
      reader.onload = (e: ProgressEvent<FileReader>) => {
        // Ensure e.target.result is treated as a string, which is the base64 result
        if (e.target && e.target.result) {
          this.uploadedImages.push(e.target.result as string); 
          this.successMessage = 'Photo uploaded successfully!'; 
        }
      };
      reader.readAsDataURL(file); 
    });
  }
}
bike = {
  shop_name: '',
  experience: '',
  opening_time: '',
  closing_time: '',
  closing_day: '',
  address: ''
};

paymentMethods = [
  { name: 'UPI', icon: 'assets/th (3).jpeg' },
  { name: 'Credit/Debit Card', icon: 'assets/mastercard_PNG23.png' },
  { name: 'Net Banking', icon: 'assets/8983163.png' },
  { name: 'Cash', icon: 'https://cdn-icons-png.freepik.com/512/8992/8992633.png' },  // Add Cash
];

selectedMethod: any = null;
selectedMethodIndex: number | null = null;
cardDetails = { number: '', name: '', expiry: '', cvv: '' };
bank: string = '';
banks = ['HDFC BANK', 'SBI BANK', 'KOTAK BANK'];
nameTouched = false;
expiryTouched = false;
cvvTouched = false;
cardNumberTouched: boolean = false;

selectedUpiMethod: string = 'UPI'; // Default UPI method is selected
upiId: string = '';
phonePeId: string = '';
googlePayId: string = '';
paytmId: string = '';

selectedCashOption: string = '';
selectedBank: string = '';
customBankName: string = '';

confirmCashPayment() {
alert('Cash payment confirmed. Thank you!');
}
onBankSelection() {
if (this.selectedBank !== 'Other') {
  this.customBankName = ''; // Clear custom bank name if a predefined bank is selected
}
}

isBankSelected(): boolean {
// Ensure either a predefined or a custom bank name is selected
return !!this.selectedBank && (this.selectedBank !== 'Other' || this.customBankName.trim().length > 0);
}
selectMethod(method: any, index: number) {
  this.selectedMethod = method;
  this.selectedMethodIndex = index;
}

processPayment() {
  console.log('Processing payment...');
}

allowOnlyNumbers(event: KeyboardEvent): void {
  const charCode = event.key.charCodeAt(0);
  // Allow only numbers (char codes 48-57)
  if (charCode < 48 || charCode > 57) {
    event.preventDefault();
  }
}
allowOnlyString(event: KeyboardEvent): void {
  const char = event.key;

  // Regex to allow letters and spaces only
  const regex = /^[a-zA-Z\s]*$/;

  if (!regex.test(char)) {
    event.preventDefault();
  }
}

isValidCardNumber(cardNumber: string): boolean {
  const sanitizedNumber = cardNumber.replace(/\s+/g, ''); // Remove spaces
  return /^[0-9]{14,16}$/.test(sanitizedNumber); // Check for 14-16 digits
}

onCardNumberChange(value: string): void {
  this.cardDetails.number = value; // Update the card number
}


isValidName(name: string): boolean {
  const nameRegex = /^[a-zA-Z]+(?: [a-zA-Z]+)*$/;
  return nameRegex.test(name);
}


isValidExpiry(expiry: string): boolean {

  
  // DD/MM/YYYY format: e.g., 28/12/2024
  const expiryPatternDDMMYYYY = /^(0[1-9]|[12][0-9]|3[01])\/(0[1-9]|1[0-2])\/\d{4}$/;
  
  return expiryPatternDDMMYYYY.test(expiry) || expiryPatternDDMMYYYY.test(expiry);
}


isValidCvv(cvv: string): boolean {
  const cvvRegex = /^[0-9]{3,4}$/; // Allow 3 or 4 digits
  return cvvRegex.test(cvv);
}

isFormValid(): boolean {
  return (
    this.isValidCardNumber(this.cardDetails.number) &&
    this.isValidName(this.cardDetails.name) &&
    this.isValidExpiry(this.cardDetails.expiry) &&
    this.isValidCvv(this.cardDetails.cvv)
  );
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
