import { Component, Input, OnInit } from '@angular/core';
import { RestaurantService } from '../../services/restaurant.service';
import { ActivatedRoute } from '@angular/router';
import { CommonModule } from '@angular/common';
import { NgModule } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { UserType,ApiResponse } from '../../restaurant-interface';

@Component({
  selector: 'app-restaurant-details',
  standalone: true,
  imports: [CommonModule,FormsModule],
  templateUrl: './restaurant-details.component.html',
  styleUrls: ['./restaurant-details.component.css']
})
export class RestaurantDetailsComponent implements OnInit {
  restaurantDetails: readonly UserType[] = []; // Declare as readonly to ensure immutability
  bookingFormVisible: boolean = false;
  slideIndex = 0;
  loading: boolean = true; // Add loading variable for spinner
  errorMessage: string = ''; // Define errorMessage as a string property
  selectedRestaurant: Readonly<UserType> | undefined = undefined; // Use Readonly to ensure object immutability

  uploadedImages: string[] = [];
  successMessage: string = '';
  /**
   * Constructor to inject services.
   * @param {ActivatedRoute} route - The activated route for accessing route parameters.
   * @param {RestaurantService} restaurantService - The service responsible for fetching restaurant data.
   */
  constructor(
    private route: ActivatedRoute,
    private restaurantService: RestaurantService
  ) { }

   /**
   * Helper function to parse services list from a comma-separated string.
   * @param {string} servicesString - The comma-separated string of services.
   * @returns {string[]} An array of individual services.
   */
   parseServices(servicesString: string): readonly string[] {
    // Return a new array each time, treating it as immutable
    return servicesString ? servicesString.split(',') : [];
  }

   /**
   * Lifecycle hook that is called on component initialization.
   * Fetches the restaurant details and subscribes to selected restaurant data.
   */
   ngOnInit(): void {
    this.getRestaurantDetails(1);
    this.restaurantService.selectedRestaurant$.subscribe((restaurant) => {
      this.selectedRestaurant = restaurant ? { ...restaurant } : undefined; // Clone object to prevent external mutation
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
   * Fetches the details of a restaurant by its ID.
   * @param {number} restaurantId - The ID of the restaurant whose details are to be fetched.
   */
  getRestaurantDetails(restaurantId: number){
    this.loading = true; // Show spinner before data load
    this.restaurantService.getRestaurantDetails(restaurantId).subscribe(
      (response: ApiResponse) => {
        if (response && response.body) {
          this.restaurantDetails = response.body.map((item) => {
            return {
              ...item,
              offered_services: Array.isArray(item.offered_services)
                ? item.offered_services
                : JSON.parse(item.offered_services || '[]'),  // Parse offered_services
              mode_of_payment: Array.isArray(item.mode_of_payment)
                ? item.mode_of_payment
                : JSON.parse(item.mode_of_payment || '[]'),     // Parse mode_of_payment
              facilities: Array.isArray(item.facilities)
                ? item.facilities
                : JSON.parse(item.facilities || '[]'),          // Parse facilities
              seating_type: Array.isArray(item.seating_type)
                ? item.seating_type
                : JSON.parse(item.seating_type || '[]'),        // Parse seating_type
              gmail: item.gmail ? item.gmail.replace(/"/g, '') : '' // Remove extra quotes from gmail
            };
          });

          // Store the details in localStorage
          localStorage.setItem('restaurantDetails', JSON.stringify(this.restaurantDetails));
        } else {
        }
        this.loading = false; // Hide spinner after data is loaded
      },
      (error: string) => {
        this.errorMessage = 'Error fetching restaurant details. Please try again later.'; // Set the error message
        this.loading = false; // Hide spinner on error
        this.showErrorDialog(this.errorMessage); // Display error dialog
      }
    );
  }

   /**
   * Sets the error message when an error occurs.
   * @param {string} errorMessage - The error message to be set.
   */
  setErrorMessage(errorMessage: string) {
    this.errorMessage = errorMessage; // Set the error message string
  }

  /**
   * Displays an error dialog to the user.
   * @param {string} errorMessage - The message to be displayed in the error dialog.
   */
  showErrorDialog(errorMessage: string){
    // Implementation for displaying the error dialog
  }

  toggleBookingFormVisibility() {
    this.bookingFormVisible = !this.bookingFormVisible;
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
  onBankSelection() {
    if (this.selectedBank !== 'Other') {
      this.customBankName = ''; // Clear custom bank name if a predefined bank is selected
    }
  }
  
  isBankSelected(): boolean {
    // Ensure either a predefined or a custom bank name is selected
    return !!this.selectedBank && (this.selectedBank !== 'Other' || this.customBankName.trim().length > 0);
  }
  isFormValid(): boolean {
    return (
      this.isValidCardNumber(this.cardDetails.number) &&
      this.isValidName(this.cardDetails.name) &&
      this.isValidExpiry(this.cardDetails.expiry) &&
      this.isValidCvv(this.cardDetails.cvv)
    );
  }
 
  
  onFileChange(event: Event) {
    const input = event.target as HTMLInputElement;

    if (input.files && input.files.length > 0) {
      const files = Array.from(input.files);
      files.forEach((file) => {
        const reader = new FileReader();
        reader.onload = () => {
          if (reader.result) {
            
            this.uploadedImages.push(reader.result as string);
          }
        };
        reader.readAsDataURL(file);
      });

      this.successMessage = 'Files uploaded successfully!';
    } else {
    }
  }
  closePayment(): void {
    // Logic to close or hide the payment container
    console.log('Payment container closed');
  }
  
 restaurant = {
  restaurant_name: '',
    experience: '',
    opening_time: '',
    closing_time: '',
    closing_day: '',
    address: ''
  };
   /**
   * List of image URLs for carousel display.
   * @type {Array<{ url: string }>}
   */
  @Input() images: { url: string }[] = [
    { url: 'https://s3.amazonaws.com/s3hardwareinfo/image1.jpg' },
    { url: 'https://s3.amazonaws.com/s3hardwareinfo/image2.jpg' },
    { url: 'https://s3.amazonaws.com/s3hardwareinfo/image.jpg' }
  ];

    /**
   * The index of the currently displayed image in the carousel.
   * @type {number}
   */
  currentIndex = 0;

   /**
   * Navigate to a specific image in the carousel based on the provided index.
   * @param {number} index - The index of the image to be displayed.
   */
  goToImage(index: number) {
    this.currentIndex = index;
  }
  /**
   * Display the next image in the carousel.
   */
  nextImage() {
    this.currentIndex = (this.currentIndex + 1) % this.images.length;
  }
   /**
   * Display the previous image in the carousel.
   */
  prevImage() {
    this.currentIndex = (this.currentIndex - 1 + this.images.length) % this.images.length;
  }
}
