import { Component, Input, OnInit, TemplateRef, ViewChild } from '@angular/core';
import { FurnitureService } from '../../services/furniture.service'; 
import { ActivatedRoute } from '@angular/router';
import { CommonModule } from '@angular/common';

import { UserType,ApiResponse } from '../../furniture-interface';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-furniture-details',
  standalone: true,
  imports: [CommonModule,FormsModule],
  templateUrl: './furniture-details.component.html', 
  styleUrls: ['./furniture-details.component.css']
})
export class FurnitureDetailsComponent implements OnInit { 
  furnitureDetails: UserType[] = [];  
  pagedSections:UserType | undefined; 
  bookingFormVisible: boolean = false;
  @ViewChild('errorDialog') errorDialog!: TemplateRef<any>;
  errorMessage: string = '';
  dialog: any;
  loading: boolean = true;
  selectedFurniture: UserType |undefined;
  uploadedImages: string[] = []; 
  successMessage: string = ''; 

    /**
   * Constructor to initialize the component with dependencies.
   * 
   * @param route - The ActivatedRoute service to retrieve route parameters.
   * @param furnitureService - The service to fetch furniture details.
   */
  constructor(private route: ActivatedRoute, private furnitureService: FurnitureService) {} 

   /**
   * Parse the services string from the response into an array.
   * 
   * @param servicesString - The string containing the list of services.
   * @returns - An array of services.
   */
  parseServices(servicesString: string): string[] {
    return JSON.parse(servicesString);
  }

   /**
   * Initialize the component by fetching furniture details.
   * Subscribes to selected furniture changes to update the view.
   */
  ngOnInit(): void {
    this.getFurnitureDetails(1); 
    this.furnitureService.selectedFurniture$.subscribe((furniture) => { 
      this.selectedFurniture = furniture;
    });
  }

   /**  Toggles the visibility of the booking form. */
  toggleBookingFormVisibility(){
    this.bookingFormVisible = !this.bookingFormVisible;
  }

    /**
   * Fetch the furniture details from the service based on furniture ID.
   * 
   * @param furnitureId - The ID of the furniture to fetch details for.
   */
  getFurnitureDetails(furnitureId: number) {
    this.furnitureService.getFurnitureDetails(furnitureId).subscribe(
      (response: ApiResponse) => {
        if (response && response.body) {
          this.furnitureDetails = response.body.map((item: UserType) => {
            return {
              ...item,
              offered_services: Array.isArray(item.offered_services)
                ? item.offered_services
                : (item.offered_services as string).replace(/"/g, '').split(',').map((s: string) => s.trim()),
          
              mode_of_payment: Array.isArray(item.mode_of_payment)
                ? item.mode_of_payment
                : (item.mode_of_payment as string).replace(/"/g, '').split(',').map((s: string) => s.trim()),
          
              gmail: item.gmail ? item.gmail.replace(/"/g, '') : ''
            };
          });
          

          localStorage.setItem('furnitureDetails', JSON.stringify(this.furnitureDetails));
        } else {
        }
        this.loading = false;
      },
      (error: string) => {
        this.errorMessage = 'Error fetching furniture services by category. Please try again later.';
        this.loading = false;
        this.showErrorDialog(this.errorMessage);
      }
    );
  }
  
  /**
   * Show the error dialog with the given error message.
   * 
   * @param errorMessage - The error message to display in the dialog.
   */
  showErrorDialog(errorMessage: string){
    this.dialog.open(this.errorDialog, {
      data: { message: errorMessage },
    });
  }

  closeErrorDialog(): void {
    this.dialog.closeAll();
  }

   /**
   * Handles the file input change event, processes the uploaded images, and updates the uploaded images array.
   * 
   * @param event - The file change event triggered by the file input.
   */
  onFileChange(event: Event){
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
  
  /** Input property that holds an array of image objects with URLs. */
  @Input() images: { url: string }[] = [
    { url: 'https://s3.amazonaws.com/s3hardwareinfo/image2.jpg' },
    { url: 'https://s3.amazonaws.com/s3hardwareinfo/image2.jpg' },
    { url: 'https://s3.amazonaws.com/s3hardwareinfo/image2.jpg' }
  ];
  
  currentIndex = 0;
   /**
   * Navigate to a specific image by its index.
   * 
   * @param index - The index of the image to navigate to.
   */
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

furniture = {
  carpenter_name: '',
    experience: '',
    opening_time: '',
    closing_time: '',
    closing_day: '',
    address: ''
  };

}
