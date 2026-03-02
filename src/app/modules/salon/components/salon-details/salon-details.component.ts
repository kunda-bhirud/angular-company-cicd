import { Component, Input, OnInit, TemplateRef, ViewChild } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { SalonService } from '../../services/salon.service';
import { CommonModule } from '@angular/common';
import { ISalon, ISalonApiResponse } from '../../salon-interface';
import { NgModule } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { take } from 'rxjs/operators';
@Component({
  selector: 'app-salon-details',
  standalone: true,
  imports: [CommonModule,FormsModule],
  templateUrl: './salon-details.component.html',
  styleUrls: ['./salon-details.component.css'],
})
export class SalonDetailsComponent implements OnInit {
  /** Array to store fetched parlour details, immutable by default */
   parlour: ISalon[] = [];
   slideIndex = 0;
carouselImages: string[] = [];
  /** Stores parsed details for a single parlour */
  readonly ParlourDetails: ISalon[] = [];

  /** Paged sections of parlours (used in pagination) */
  readonly pagedSections: ISalon[] = [];

  /** Determines if the booking form should be visible */
  bookingFormVisible = false;

  /** Reference to the error dialog template */
  @ViewChild('errorDialog') errorDialog!: TemplateRef<any>;

  /** Error message to display in the error dialog */
  errorMessage = '';

  /** Determines if data is currently being loaded */
  loading = true;

  /** URLs of uploaded images */
  readonly uploadedImages: string[] = [];

  /** Success message for any operation */
  successMessage = '';

  /** Holds the currently selected salon */
  selectedSalon: Readonly<ISalon> | undefined;

  /** Images used in the carousel */
  @Input() readonly images: { url: string }[] = [
    { url: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRY0N-xFW4v8QF0zJVqer0Nm8qGLSdPNUwthQ&s' },
    { url: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRY0N-xFW4v8QF0zJVqer0Nm8qGLSdPNUwthQ&s' },
    { url: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRY0N-xFW4v8QF0zJVqer0Nm8qGLSdPNUwthQ&s' },
  ];
fallbackImages: string[] = [
  "assets/salon1.jpeg",
  "assets/salon-cal.avif",
  "assets/salon.jpeg"
];
  /** Index of the current image being displayed in the carousel */
  currentIndex = 0;
  mobileImages: string[] = [
  'https://m.media-amazon.com/images/I/71UzFR37SfL.jpg',
  'https://media.istockphoto.com/id/921797424/photo/woman-in-mask-on-face-in-spa-beauty-salon.jpg?s=612x612&w=0&k=20&c=gGSPZOjIS2wcwQyOcjANOKpRVU0KR_iEDbRACnAoIXA=',
  'https://img.freepik.com/premium-vector/scissors-comb-stylist-silhouette-design-beauty-salon_261524-1708.jpg?w=360',
  'https://salonbizsoftware.com/wp-content/uploads/2024/02/Stylists-doing-hair-at-salon-stations.jpg'
];


  constructor(private route: ActivatedRoute, private SalonService: SalonService) {}

  /** Lifecycle hook: Fetches salon details and subscribes to selected salon updates */
ngOnInit() {
  this.loading = true;

  const salonId = Number(this.route.snapshot.paramMap.get('id'));
  if (!salonId) return;

  // Get selected salon once
  this.SalonService.selectedSalonServices$
    .pipe(take(1))
    .subscribe(salon => {
      if (salon && salon.id === salonId) {
        this.selectedSalon = salon;
        localStorage.setItem('selectedSalon', JSON.stringify(salon));
      } else {
        const storedSalon = localStorage.getItem('selectedSalon');
        if (storedSalon) {
          this.selectedSalon = JSON.parse(storedSalon);
        }
      }
    });

  this.getSalonDetails(salonId);
}
trackByIndex(index: number): number {
  return index;
}
ngAfterViewInit() {
  setInterval(() => {
    this.nextImage();
  }, 3000);
}
onImageError(index: number) {
  this.carouselImages[index] =
    this.fallbackImages[index % this.fallbackImages.length];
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
 
  // onFileChange($event: Event) {
  //   throw new Error('Method not implemented.');
  //   }
    
  /**
   * Parses a JSON string of services into an array
   * @param servicesString - The JSON string of services
   * @returns Array of service strings
   */
parseServices(data: any): string[] {
  if (!data) return [];
  // If it's already an array, just return it
  if (Array.isArray(data)) return data;
  // If it's a string, try to parse it
  try {
    return typeof data === 'string' ? JSON.parse(data) : data;
  } catch (e) {
    return [];
  }
}

  /**
   * Fetches salon details by ID and updates the parlour array.
   * @param SalonId - The ID of the salon to fetch
   */
getSalonDetails(salonId: number) {
  this.SalonService.getSalonDetails(salonId).subscribe({
    next: (response) => {
      if (response.body && response.body.length > 0) {

        const apiData = response.body[0];
        this.selectedSalon = { ...this.selectedSalon, ...apiData };

        const apiImages = [
          this.selectedSalon?.image1,
          this.selectedSalon?.image2,
          this.selectedSalon?.image3
        ];

        const validImages = apiImages.filter(
          (img): img is string => !!img && img.trim() !== ''
        );

        this.carouselImages =
          validImages.length > 0
            ? validImages
            : [...this.fallbackImages];

        this.currentIndex = 0;
      }

      this.loading = false;
    }
  });
}

  /**
   * Navigates to the specified image in the carousel
   * @param index - The index of the image to display
   */
  goToImage(index: number) {
    this.currentIndex = index;
  }

  nextImage() {
  this.currentIndex =
    (this.currentIndex + 1) % this.carouselImages.length;
}

prevImage() {
  this.currentIndex =
    (this.currentIndex - 1 + this.carouselImages.length) %
    this.carouselImages.length;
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
  
  isFormValid(): boolean {
    return (
      this.isValidCardNumber(this.cardDetails.number) &&
      this.isValidName(this.cardDetails.name) &&
      this.isValidExpiry(this.cardDetails.expiry) &&
      this.isValidCvv(this.cardDetails.cvv)
    );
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


 salon = {
  salon_name: '',
    experience: '',
    opening_time: '',
    closing_time: '',
    closing_day: '',
    address: ''
  };
}
