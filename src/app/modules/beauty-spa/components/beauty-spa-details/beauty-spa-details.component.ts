import { Component, OnInit } from '@angular/core';
import { Router,ActivatedRoute } from '@angular/router';
import { BeautySpaService } from '../../services/beauty-spa.service';
import { IBeautySpa, IBeautyApiResponse } from '../../beauty-spa.interface';

@Component({
  selector: 'app-beauty-spa-details',
  templateUrl: './beauty-spa-details.component.html',
  styleUrls: ['./beauty-spa-details.component.css']
})
export class BeautySpaDetailsComponent implements OnInit {

  selectedBeautyspa: IBeautySpa = {} as IBeautySpa;
  parlour: IBeautySpa[] = [];
  loading = true;
imagesLoading = true;


autoSlideInterval: any;

carouselImages: string[] = [
  'https://m.media-amazon.com/images/I/71UzFR37SfL.jpg',
  'https://images.unsplash.com/photo-1616394584738-fc6e612e71b9?w=600',
  'https://eadn-wc03-9258777.nxedge.io/wp-content/uploads/2023/06/BANNER-OPTION-1-scaled.jpg',
  'https://www.edubrain.in/image/bridal-banner3-min.jpg'
];

currentIndex = 0;
isDesktop = true;



  // Payment Section

     paymentMethods = [
    { name: 'UPI', icon: 'assets/th (3).jpeg' },
    { name: 'Credit/Debit Card', icon: 'assets/mastercard_PNG23.png' },
    { name: 'Net Banking', icon: 'assets/8983163.png' },
    { name: 'Cash', icon: 'https://cdn-icons-png.freepik.com/512/8992/8992633.png' },  // Add Cash
  ];
  selectedMethodIndex: number | null = null;
  selectedMethod: any;

  // UPI selection
  selectedUpiMethod = 'UPI';
  upiId = '';
  phonePeId = '';
  googlePayId = '';
  paytmId = '';

  // Card details
  cardDetails = { number: '', name: '', expiry: '', cvv: '' };
  cardNumberTouched = false;
  nameTouched = false;
  expiryTouched = false;
  cvvTouched = false;

  // Net banking
  selectedBank = '';
  customBankName = '';
  banks = ['HDFC', 'ICICI', 'SBI', 'Axis Bank', 'Kotak'];

  // Cash
  selectedCashOption = '';

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private beautyspaService: BeautySpaService
  ) {}
ngOnInit(): void {
  this.checkScreen();
  window.addEventListener('resize', () => this.checkScreen());

  this.startCarousel();

  this.selectedBeautyspa = history.state?.spa ?? {} as IBeautySpa;

  const id = Number(this.route.snapshot.paramMap.get('id'));

  this.loading = !this.selectedBeautyspa.id;

  this.getBeautyspaDetails(id);
}
startCarousel(): void {
  setInterval(() => {
    const images = this.getSpaImages(this.selectedBeautyspa);
    if (images.length > 1) {
      this.currentIndex = (this.currentIndex + 1) % images.length;
    }
  }, 3000);
}

onImageError(event: Event, index: number) {
  const img = event.target as HTMLImageElement;

  const fallbackImages = [
    'assets/beautyspa1.jpg',
    'assets/beautyspa2.jpg',
    'assets/beautyspa3.jpg'
  ];

  img.src = fallbackImages[index] ?? fallbackImages[0];
}


// Show 3 images always (API images OR fallback images)
getSpaImages(spa: IBeautySpa): string[] {
  const images = [
    spa.image1,
    spa.image2,
    spa.image3
  ].filter((img): img is string => !!img && img.trim() !== '');

  return images.length
    ? images
    : [
        'assets/beautyspa1.jpg',
        'assets/beautyspa2.jpg',
        'assets/beautyspa3.jpg'
      ];
}
onImageClick(event: MouseEvent) {
  event.stopPropagation();
  const images = this.getSpaImages(this.selectedBeautyspa);
  this.currentIndex = (this.currentIndex + 1) % images.length;
}
goToImage(index: number, event: MouseEvent) {
  event.stopPropagation();
  this.currentIndex = index;
}



checkScreen(): void {
  this.isDesktop = window.innerWidth >= 1024;
}


   getBeautyspaDetails(id: number): void {
  this.loading = true;

  this.beautyspaService.getBeautyspaDetails(id).subscribe({
    next: (res: IBeautyApiResponse) => {

      const body = res.body;

      const spa: IBeautySpa =
        Array.isArray(body)
          ? body[0]
          : body.data?.[0] ?? {} as IBeautySpa;

      this.selectedBeautyspa = {
        ...this.selectedBeautyspa,
        ...spa,

        opening_time:
          spa.opening_time ||
          this.selectedBeautyspa.opening_time ||
          this.selectedBeautyspa.another_opening_time,

        closing_time:
          spa.closing_time ||
          this.selectedBeautyspa.closing_time ||
          this.selectedBeautyspa.another_closing_time
      };

      this.parlour = Array.isArray(body)
        ? body
        : body.data ?? [];

      const apiImages = ['image1', 'image2', 'image3', 'image4']
        .map(key => spa[key as keyof IBeautySpa])
        .filter(
          (img): img is string =>
            typeof img === 'string' && img.trim().length > 0
        );

      // ✅ ONLY override if API really sent images
      if (apiImages.length > 0) {
        this.carouselImages = apiImages;
      }

      this.imagesLoading = false;
      this.loading = false;
    },
    error: () => {
      this.imagesLoading = false;
      this.loading = false;
    }
  });
}

hasValidCarouselImages(): boolean {
  return !this.imagesLoading &&
         Array.isArray(this.carouselImages) &&
         this.carouselImages.some(img => img && img.trim().length > 0);
}



 

  nextImage(): void {
    this.currentIndex = (this.currentIndex + 1) % this.carouselImages.length;
  }

  prevImage(): void {
    this.currentIndex = (this.currentIndex - 1 + this.carouselImages.length) % this.carouselImages.length;
  }

  // Payment
  selectMethod(method: any, index: number) {
    this.selectedMethod = method;
    this.selectedMethodIndex = index;
  }

  processPayment() {
    alert(`Payment processed through ${this.selectedMethod?.name || 'N/A'}`);
  }

  confirmCashPayment() {
    alert('Cash payment confirmed!');
  }

  // Validation helpers
  allowOnlyNumbers(e: KeyboardEvent) { if (!/[0-9]/.test(e.key)) e.preventDefault(); }
  allowOnlyString(e: KeyboardEvent) { if (!/[a-zA-Z\s]/.test(e.key)) e.preventDefault(); }

  isValidCardNumber(num: string) { return /^[0-9]{14,16}$/.test(num || ''); }
  isValidName(name: string) { return /^[a-zA-Z\s]+$/.test(name || ''); }
  isValidCvv(cvv: string) { return /^[0-9]{3}$/.test(cvv || ''); }

  isFormValid() {
    return (
      this.isValidCardNumber(this.cardDetails.number) &&
      this.isValidName(this.cardDetails.name) &&
      !!this.cardDetails.expiry &&
      this.isValidCvv(this.cardDetails.cvv)
    );
  }

  isBankSelected() {
    return this.selectedBank !== '' && this.selectedBank !== undefined;
  }

  onCardNumberChange(value: string) { this.cardDetails.number = value; }

  onBankSelection() { if (this.selectedBank !== 'Other') this.customBankName = ''; }

  // Contact & map
  openWhatsAppChat(number: string) { if (number) window.open(`https://wa.me/${number}`, '_blank'); }
  makePhoneCall(number: string) { if (number) window.location.href = `tel:${number}`; }
  onGetDirection(address: string) {
    if (!address) return;
    window.open(`https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(address)}`, '_blank');
  }

  hasParlour(): boolean { return Array.isArray(this.parlour) && this.parlour.length > 0; }

  encode(value: string): string { return encodeURIComponent(value); }
}

















