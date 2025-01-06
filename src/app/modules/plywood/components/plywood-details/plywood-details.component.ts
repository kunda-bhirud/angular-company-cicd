import { Component, Input, OnInit, TemplateRef, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';

import { IPlywood, IPlywoodApiResponse } from '../../plywood-interface';
import { plywoodService } from '../../services/plywood.service';
import { FormsModule } from '@angular/forms';
@Component({
  selector: 'app-plywood-details',
  standalone: true,
  imports: [CommonModule,FormsModule],
  templateUrl: './plywood-details.component.html', 
  styleUrls: ['./plywood-details.component.css']  
})
export class PlywoodDetailsComponent implements OnInit {
  plywoodDetails: IPlywood[] = [];  
  pagedSections: IPlywood[] = []; 
  bookingFormVisible: boolean = false;
  @ViewChild('errorDialog') errorDialog!: TemplateRef<string>;
  errorMessage: string = '';
  dialog: any;
  loading: boolean = true;
  selectedPlywood: IPlywood | undefined = undefined;
  uploadedImages: string[] = []; 
  successMessage: string = ''; 
  slideIndex = 0;

  constructor(private plywoodService: plywoodService) {} 

  parseServices(servicesString: string): string[] {
    return JSON.parse(servicesString);
  }

  ngOnInit() {
    this.getPlywoodDetails(1); 
    this.plywoodService.selectedPlywood$.subscribe((plywood) => {
      this.selectedPlywood = plywood;
      this.showSlides();
    });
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
  toggleBookingFormVisibility() {
    this.bookingFormVisible = !this.bookingFormVisible;
  }

  getPlywoodDetails(plywoodId: number) {  
    this.plywoodService.getPlywoodDetails(plywoodId).subscribe(
      (response : IPlywoodApiResponse) => {
        if (response && response.body) {
          this.plywoodDetails = response.body.map((item: any) => {
            /**Parse JSON string fields like offered_services and mode_of_payment */
            return {
              ...item,
              offered_services: JSON.parse(item.offered_services),  
              mode_of_payment: JSON.parse(item.mode_of_payment)      
            };
          });
          /**Store in localStorage */
          localStorage.setItem('plywoodDetails', JSON.stringify(this.plywoodDetails));  
        } else {
        }
        this.loading = false;
      },
      (error: string) => {
        this.errorMessage = 'Error fetching plywood services by category. Please try again later.';
        this.loading = false;
        this.showErrorDialog(this.errorMessage);
      }
    );
  }
  

  showErrorDialog(errorMessage: string) {
    this.dialog.open(this.errorDialog, {
      data: { message: errorMessage },
    });
  }

  closeErrorDialog() {
    this.dialog.closeAll();
  }

  /**This method handles the file input change event */
    onFileChange(event: Event)
    {
    const input = event.target as HTMLInputElement;

    if (input.files) {
      const files = Array.from(input.files);
      /**Clear the array for new uploads */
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

 plywood = {
  workshop_name: '',
    experience: '',
    opening_time: '',
    closing_time: '',
    closing_day: '',
    address: ''
  };

}
