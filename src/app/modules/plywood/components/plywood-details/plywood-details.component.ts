import { Component, Input, OnInit, TemplateRef, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute } from '@angular/router';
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
  bookingFormVisible = false;
  @ViewChild('errorDialog') errorDialog!: TemplateRef<string>;
  errorMessage = '';
  dialog: any;
  loading = true;
  selectedPlywood: IPlywood | undefined = undefined;
  uploadedImages: string[] = []; 
  successMessage = ''; 
  slideIndex = 0;
carouselImages: string[] = [];
currentSlideIndex = 0;

  currentIndexes: Record<number, number> = {};
 constructor(
  private plywoodService: plywoodService,
  private route: ActivatedRoute
) {}

  parseServices(servicesString: string): string[] {
    return JSON.parse(servicesString);
  }

fallbackImages = [
  'assets/plywood1.jpg',
  'assets/plywood2.jpg',
  'assets/plywood3.jpg'
];
ngOnInit() {

  let hasData = false;

  // ✅ 1. GET DATA FROM ROUTER STATE
  const stateData = history.state?.plywood;
  console.log("STATE DATA:", stateData);

  if (stateData && stateData.id) {
    console.log("✅ FROM ROUTER STATE:", stateData);

    this.selectedPlywood = stateData;
    this.plywoodDetails = [stateData];

    // 🔥 IMPORTANT FIX
    this.setCarouselImages(stateData);

    hasData = true;
    this.loading = false;

    this.showSlides();
  }

  // ✅ 2. FALLBACK: SERVICE
  this.plywoodService.selectedPlywood$.subscribe((plywood) => {
    if (plywood && !hasData) {
      console.log("✅ FROM SERVICE:", plywood);

      this.selectedPlywood = plywood;
      this.plywoodDetails = [plywood];

      // 🔥 IMPORTANT FIX
      this.setCarouselImages(plywood);

      hasData = true;
      this.loading = false;

      this.showSlides();
    }
  });

  // ✅ 3. API CALL (ALWAYS)
  this.route.paramMap.subscribe(params => {
    const id = Number(params.get('id'));

    if (id) {
      this.getPlywoodDetails(id, hasData);
    }
  });
}
onPlywoodImageError(event: Event, index: number) {
    const imgEl = event.target as HTMLImageElement;
    imgEl.src = this.fallbackImages[index % this.fallbackImages.length]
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
setCarouselImages(plywood: any) {

  if (plywood?.images && Array.isArray(plywood.images)) {
    this.carouselImages = plywood.images;
  } 
  else if (typeof plywood?.images === 'string') {
    this.carouselImages = plywood.images.split(',');
  } 
  else {
    this.carouselImages = this.fallbackImages;
  }

  // 🔥 START AUTO SLIDE
  this.startAutoSlide();
}
getPlywoodDetails(id: number, hasServiceData: boolean) {

  this.plywoodService.getPlywoodDetails(id).subscribe(
    (response: any) => {

      console.log("Full API response:", response);

      let data;

      if (Array.isArray(response)) {
        data = response;
      } else {
        data = response?.body;
      }

      // ✅ Handle string response (AWS case)
      if (typeof data === 'string') {
        data = JSON.parse(data);
      }

      if (Array.isArray(data) && data.length > 0) {

        // ✅ Always update extra API data
        this.plywoodDetails = data;

        // ✅ Only override if NO back page data
        if (!hasServiceData) {
          this.selectedPlywood = data[0];
        }

        // 🔥🔥 MAIN FIX (YOU WERE MISSING THIS)
        this.setCarouselImages(data[0]);

        console.log("✅ FINAL:", this.selectedPlywood);
        console.log("🔥 CAROUSEL:", this.carouselImages);
      }

      this.loading = false;
    },
    (error) => {
      console.error("API Error:", error);
      this.loading = false;
    }
  );
}
showErrorDialog(errorMessage: string) {
    this.dialog.open(this.errorDialog, {
      data: { message: errorMessage },
    });
  }
startAutoSlide() {
  setInterval(() => {

    if (this.carouselImages.length > 0) {
      this.currentSlideIndex =
        (this.currentSlideIndex + 1) % this.carouselImages.length;
    }

  }, 3000); // 3 seconds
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
