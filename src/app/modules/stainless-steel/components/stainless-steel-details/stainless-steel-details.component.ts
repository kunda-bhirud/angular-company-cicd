import { Component, Input, OnInit, TemplateRef, ViewChild } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { StainlessSteelService } from '../../services/stainless-steel.service';
import { CommonModule } from '@angular/common';
import { BehaviorSubject } from 'rxjs';
import { ISteel,IStainlessSteelApiResponse } from '../../stainless-steel-interface';
import { MatDialog } from '@angular/material/dialog';
import { FormsModule } from '@angular/forms';

/**
 * Component displaying stainless steel details with booking form and image carousel.
 */
@Component({
  selector: "app-stainless-steel-details",
  standalone: true,
  imports: [CommonModule,FormsModule],
  templateUrl: "./stainless-steel-details.component.html",
  styleUrls: ["./stainless-steel-details.component.css"]
})
export class StainlessSteelDetailsComponent implements OnInit {
  /** Array to hold details of stainless steel items */
  steelDetails: ReadonlyArray<ISteel> = [];

  /** Array for paginated data of sections */
  pagedSections: ReadonlyArray<ISteel> = [];

  /** Controls visibility of booking form */
  bookingFormVisible: boolean = false;

  /** Reference to error dialog template */
  @ViewChild("errorDialog") errorDialog!: TemplateRef<string>;

  /** Stores error messages */
  errorMessage: string = "";

  /** Loading indicator flag */
  loading: boolean = true;

  /** Array to hold uploaded images, allowing string | ArrayBuffer | null types */
  uploadedImages: ReadonlyArray<string | ArrayBuffer | null> = [];

  /** Message shown on successful photo upload */
  successMessage: string = "";

  /** Holds selected stainless steel item details */
  selectedStainlessSteel: ISteel | undefined = undefined;
  slideIndex = 0;

  /** Input property to accept an array of images for carousel */
  @Input() images: readonly { url: string }[] = [
    { url: "https://s3.amazonaws.com/s3hardwareinfo/image1.jpg" },
    { url: "https://s3.amazonaws.com/s3hardwareinfo/image2.jpg" },
    { url: "https://s3.amazonaws.com/s3hardwareinfo/image.jpg" }
  ];

  /** Current index of the image in the carousel */
  currentIndex = 0;

  /**
   * Constructor with service and route dependencies.
   * @param route - ActivatedRoute for fetching route parameters
   * @param stainlessSteelService - Service to fetch stainless steel data
   * @param dialog - Angular Material Dialog for modal dialogs
   */
  constructor(
    private route: ActivatedRoute,
    private stainlessSteelService: StainlessSteelService,
    public dialog: MatDialog
  ) {}

  /**
   * Angular lifecycle hook to initialize component and fetch initial data.
   */
  ngOnInit() : void {
    this.getStainlessSteelDetails(1); // Fetch initial stainless steel details

    // Subscribe to service's selected stainless steel observable
    this.stainlessSteelService.selectedStainlessSteel$.subscribe((stainlessSteel) => {
      this.selectedStainlessSteel = stainlessSteel ?? undefined;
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
  /**
   * Toggles the visibility of the booking form.
   */
  toggleBookingFormVisibility() {
    this.bookingFormVisible = !this.bookingFormVisible;
  }

  /**
   * Fetches stainless steel details by ID.
   * @param stainlessSteelId - The ID of the stainless steel item to fetch.
   */
  getStainlessSteelDetails(stainlessSteelId: number) {
    this.loading = true;
    this.stainlessSteelService.getStainlessSteelDetails(stainlessSteelId).subscribe(
      (data: IStainlessSteelApiResponse) => {
        if (data && data.body) {
          this.steelDetails = Object.freeze(
            data.body.map((item: ISteel) => {
              return {
                ...item,
                offered_services: Array.isArray(item.offered_services)
                  ? item.offered_services
                  : JSON.parse(item.offered_services || "[]"), 
                mode_of_payment: Array.isArray(item.mode_of_payment)   
                  ? item.mode_of_payment
                  : JSON.parse(item.mode_of_payment || "[]"),
                email: item.email ? item.email.replace(/"/g, "") : ""
              };
            })
          );
          localStorage.setItem("steelDetails", JSON.stringify(this.steelDetails));
        } else {
          this.steelDetails = [];
        }
        this.loading = false;
      },
      (error) => {
        this.errorMessage = "Error fetching stainless steel details. Please try again later.";
        this.loading = false;
        this.showErrorDialog(this.errorMessage);
      }
    );
  }

  /**
   * Opens error dialog with a custom error message.
   * @param errorMessage - The message to display in the error dialog.
   */
  showErrorDialog(errorMessage: string) {
    this.dialog.open(this.errorDialog, {
      data: { message: errorMessage }
    });
  }

  /**
   * Closes the error dialog.
   */
  closeErrorDialog() {
    this.dialog.closeAll();
  }

  /**
   * Handles file input change and processes image files.
   * @param event - The event object from file input.
   */
  onFileChange(event: Event) {
    const input = event.target as HTMLInputElement;

    if (input.files) {
      const files = Array.from(input.files);
      this.uploadedImages = Object.freeze(
        files.map((file) => {
          const reader = new FileReader();
          reader.onload = (e: any) => {
            this.successMessage = "Photo uploaded successfully!";
            return e.target.result;
          };
          reader.readAsDataURL(file);
          return reader.result; // asynchronous behavior: need to ensure the result is handled correctly
        })
      );
    }
  }

  /**
   * Navigate to a specific image in the carousel.
   * @param index - The index of the target image.
   */
  goToImage(index: number) {
    this.currentIndex = index;
  }

  /**
   * Move to the next image in the carousel.
   */
  nextImage() {
    this.currentIndex = (this.currentIndex + 1) % this.images.length;
  }

  /**
   * Move to the previous image in the carousel.
   */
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


 stainlesssteel = {
  shop_name: '',
    experience: '',
    opening_time: '',
    closing_time: '',
    closing_day: '',
    address: ''
  };

}
