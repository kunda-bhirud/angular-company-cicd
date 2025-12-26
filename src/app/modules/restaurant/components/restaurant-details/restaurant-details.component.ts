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
  bookingFormVisible = false;
  slideIndex = 0;
  loading = true; // Add loading variable for spinner
  errorMessage = ''; // Define errorMessage as a string property
  selectedRestaurant: Readonly<UserType> | undefined = undefined; // Use Readonly to ensure object immutability
  uploadedImages: string[] = [];
  successMessage = '';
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
  const restaurantId = Number(this.route.snapshot.paramMap.get('id'));
  // 1) Fetch data by ID
  if (restaurantId) {
    this.getRestaurantDetails(restaurantId);
  }
  // 2) Subscribe to selected restaurant  
  this.restaurantService.selectedRestaurant$.subscribe((restaurant) => {
    if (restaurant) {
      this.selectedRestaurant = { ...restaurant };
      setTimeout(() => this.showSlides(), 500);
    }
    // If no restaurant from BehaviorSubject BUT id exists → get data from API
    else if (restaurantId && this.restaurantDetails.length > 0) {
      this.selectedRestaurant = { ...this.restaurantDetails[0] };
      setTimeout(() => this.showSlides(), 500);
    }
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
    getRestaurantDetails(restaurantId: number) {
  this.loading = true;

  this.restaurantService.getRestaurantDetails(restaurantId).subscribe(
    (response: any) => { // use `any` to avoid TS errors
      if (response && response.body) {
        let data = response.body;

        // Unwrap nested array
        if (Array.isArray(data) && Array.isArray(data[0])) {
          data = data[0];
        }

       this.restaurantDetails = [
  {
    restaurant_name: '',            // fill with API value if exists
    experience: '',                 // fill with API value if exists
    opening_time: '',               // fill if available
    closing_time: '',               // fill if available
    closing_day: '',                // fill if available
    address: '',                    // fill if available
    offered_services: this.parseArray(data[0]),
    facilities: this.parseArray(data[1]),
    seating_type: this.parseArray(data[2]),
    gmail: data[3]?.replace(/"/g, '') || '',
    id: data[4],
    mode_of_payment: this.parseArray(data[5])
  } as UserType
];
        localStorage.setItem('restaurantDetails', JSON.stringify(this.restaurantDetails));
      }
      this.loading = false;
    },
    (error) => {
      console.error('Error fetching restaurant details', error);
      this.errorMessage = 'Error fetching restaurant details. Please try again later.';
      this.loading = false;
      this.showErrorDialog(this.errorMessage);
    }
  );
}

parseArray(value: any) {
  if (Array.isArray(value)) return value;
  try {
    return JSON.parse(value || '[]');
  } catch {
    return [];
  }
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
  bank = '';
  banks = ['HDFC BANK', 'SBI BANK', 'KOTAK BANK'];
  nameTouched = false;
  expiryTouched = false;
  cvvTouched = false;
  cardNumberTouched = false;
selectedUpiMethod = 'UPI'; // Default UPI method is selected
upiId = '';
phonePeId = '';
googlePayId = '';
paytmId = '';
selectedCashOption = '';
selectedBank = '';
customBankName = '';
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