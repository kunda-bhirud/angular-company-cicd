import { Component, Input, OnInit } from '@angular/core';
import { SanitaryService } from '../../services/sanitary.service';
import { ActivatedRoute } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { UserType,ApiResponse } from '../../sanitary-interface';

@Component({
  selector: 'app-sanitary-details',
  standalone: true,
  imports: [CommonModule,FormsModule],
  templateUrl: './sanitary-details.component.html',
  styleUrls: ['./sanitary-details.component.css']
})
export class SanitaryDetailsComponent implements OnInit {
  sanitaryDetails: UserType[] = [];
  bookingFormVisible: boolean = false;
  loading: boolean = true; // Add loading variable for spinner
  errorMessage: string = ''; // Define errorMessage as a string property
  selectedSanitary: UserType | undefined;
  slideIndex = 0;
  uploadedImages: any;

  constructor(
    private route: ActivatedRoute,
    private sanitaryService: SanitaryService
  ) { }

   /**
   * Parses a comma-separated service string into an array of services.
   * @param servicesString - Comma-separated string of services.
   * @returns Array of services.
   */
  parseServices(servicesString: string): string[] {
    return servicesString ? servicesString.split(',') : [];
  }

    /**
   * Lifecycle hook called on component initialization.
   * Fetches sanitary details and subscribes to selected sanitary changes.
   */
  ngOnInit(): void {
      this.getSanitaryDetails(2);
      this.sanitaryService.selectedSanitary$.subscribe((sanitary) => { this.selectedSanitary = sanitary;});
      this.showSlides();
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
 
    /**
   * Lifecycle hook called on component initialization.
   * Fetches sanitary details and subscribes to selected sanitary changes.
   */
  getSanitaryDetails(sanitaryId: number) {
    this.loading = true; // Show spinner before data load
    this.sanitaryService.getSanitaryDetails(sanitaryId).subscribe(
      (response: ApiResponse) => {
        if (response && response.body) {
          this.sanitaryDetails = response.body.map((item: UserType) => {
            return {
              ...item,
              offered_services: Array.isArray(item.offered_services)
                 ? item.offered_services
                 : JSON.parse(item.offered_services || '[]'),  // Parse offered_services as an array or return an empty array
  
              mode_of_payment: Array.isArray(item.mode_of_payment)
                 ? item.mode_of_payment
                 : JSON.parse(item.mode_of_payment || '[]'),   // Parse mode_of_payment as an array or return an empty array
              gmail: item.gmail ? item.gmail.replace(/"/g, '') : '' // Remove extra quotes from gmail
            };
          });
  
          // Store the details in localStorage
          localStorage.setItem('sanitaryDetails', JSON.stringify(this.sanitaryDetails));
        } else {
        }
        this.loading = false; // Hide spinner after data is loaded
      },
      (error: string) => {
        this.errorMessage = 'Error fetching sanitary details. Please try again later.'; 
        this.loading = false; 
        this.showErrorDialog(this.errorMessage); 
      }
    );
  }

    /**
   * Sets the error message for display in the component.
   * @param errorMessage - The error message to display.
   */
  setErrorMessage(errorMessage: string) {
    this.errorMessage = errorMessage; 
  }

   /**
   * Displays an error dialog with the provided error message.
   * @param errorMessage - The error message to display in the dialog.
   */
  showErrorDialog(errorMessage: string){
    // Implementation for displaying the error dialog
    console.log('Error Dialog:', errorMessage); // Replace with actual dialog logic
  }

   /** Toggles the visibility of the booking form. */
  toggleBookingFormVisibility() {
    this.bookingFormVisible = !this.bookingFormVisible;
  }

   /**  Toggles the visibility of the booking form. */
  @Input() images: { url: string }[] = [
    { url: 'https://s3.amazonaws.com/s3hardwareinfo/image1.jpg' },
    { url: 'https://s3.amazonaws.com/s3hardwareinfo/image2.jpg' },
    { url: 'https://s3.amazonaws.com/s3hardwareinfo/image.jpg' }
  ];
  /** Index of the currently displayed image */
  currentIndex = 0;

   /**
   * Changes the displayed image to the specified index.
   * @param index - The index of the image to display.
   */
  goToImage(index: number) {
    this.currentIndex = index;
  }

   /** Advances to the next image in the image array. */
  nextImage() {
    this.currentIndex = (this.currentIndex + 1) % this.images.length;
  }

   /** Goes back to the previous image in the image array. */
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


}
