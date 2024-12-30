import { Component, Input, OnInit, TemplateRef, ViewChild } from '@angular/core';
import { BeautySpaService } from '../../services/beauty-spa.service';
import { ActivatedRoute } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IBeautySpa } from '../../beauty-spa.interface';

@Component({
  selector: 'app-beauty-spa-details',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './beauty-spa-details.component.html',
  styleUrls: ['./beauty-spa-details.component.css']
})

export class BeautySpaDetailsComponent implements OnInit {
  parlour: IBeautySpa[] = []
  ParlourDetails: IBeautySpa[] = [];
  pagedSections: IBeautySpa[] = [];
  bookingFormVisible: boolean = false;
  @ViewChild('errorDialog') errorDialog!: TemplateRef<string>;
  errorMessage: string = '';
  dialog: unknown;
  loading: boolean = true;

  uploadedImages: string[] = [];
  successMessage: string = '';
  selectedBeautyspa: IBeautySpa | undefined = undefined;
  slideIndex = 0;

  constructor(private route: ActivatedRoute, private beautyspaService: BeautySpaService) { }
  beautyspaDetails(): void {
    this.getBeautyspaDetails(1);
  }

  ngOnInit() {
    this.getBeautyspaDetails(1);
    this.beautyspaService.selectedBeautyspa$.subscribe((beautyspa) => {
      this.selectedBeautyspa = beautyspa;
      this.showSlides();
    }
    );
  }
  showSlides() {
    const slides = document.getElementsByClassName("mySlides") as HTMLCollectionOf<HTMLElement>;
  
    for (let i = 0; i < slides.length; i++) {
      slides[i].classList.remove("active");  
    }
  
    this.slideIndex++;
    if (this.slideIndex > slides.length) {
      this.slideIndex = 1;  
    }
  
    slides[this.slideIndex - 1].classList.add("active"); 
    setTimeout(() => this.showSlides(), 3000);  
  }
 
  
  parseServices(services: string): string[] {
    
    const cleanedServices = services.replace(/[\[\]"']/g, '');
    return cleanedServices.split(',').map((service) => service.trim());
  }



  getBeautyspaDetails(beautyspaId: number) {
    this.beautyspaService.getBeautyspaDetails(beautyspaId).subscribe(
      (data) => {
        this.parlour = data.body;

        if (this.parlour.length > 0) {
          
          if (typeof this.parlour[0].offered_services === 'string') {
            this.parlour[0].offered_services = this.parseServices(this.parlour[0].offered_services);
          }

          if (this.parlour.length > 0) {

            if (typeof this.parlour[0].facilities === 'string') {
              this.parlour[0].facilities = this.parseServices(this.parlour[0].facilities);
            }
          }

          if (typeof this.parlour[0].mode_of_payment === 'string') {
            try {
              this.parlour[0].mode_of_payment = JSON.parse(this.parlour[0].mode_of_payment);
            } catch (error) {
              this.parlour[0].mode_of_payment = [];
            }
          }

          if (this.parlour[0].massage) {
            if (typeof this.parlour[0].massage === 'string') {
             
              this.parlour[0].massage = this.parseServices(this.parlour[0].massage);
            } else if (Array.isArray(this.parlour[0].massage)) {
              
            } else {
             
              this.parlour[0].massage = [];
            }
          }
          if (typeof this.parlour[0].makeup === 'string') {
            try {
              this.parlour[0].makeup = JSON.parse(this.parlour[0].makeup);
            } catch (error) {
              this.parlour[0].makeup = [];
            }
          }
          if (typeof this.parlour[0].hair_care === 'string') {
            try {
              this.parlour[0].hair_care = JSON.parse(this.parlour[0].hair_care);
            } catch (error) {
              this.parlour[0].hair_care = [];
            }
          }
          if (typeof this.parlour[0].skin_care_treatments === 'string') {
            try {
              this.parlour[0].skin_care_treatments = JSON.parse(this.parlour[0].skin_care_treatments);
            } catch (error) {
              this.parlour[0].skin_care_treatments = [];
            }
          }
          if (typeof this.parlour[0].nails === 'string') {
            try {
              this.parlour[0].nails = JSON.parse(this.parlour[0].nails);
            } catch (error) {
              this.parlour[0].nails = [];
            }
          }


        }
        localStorage.setItem('ParlourDetails', JSON.stringify(this.parlour));
      },
      (error) => {
      }
    );

  }
  paymentMethods = [
    { name: 'UPI', icon: 'assets/th (3).jpeg' },
    { name: 'Credit/Debit Card', icon: 'assets/mastercard_PNG23.png' },
    { name: 'Net Banking', icon: 'assets/8983163.png' }
  ];
  selectedMethod: any = null;
  selectedMethodIndex: number | null = null;
  upiId: string = '';
  cardDetails = { number: '', name: '', expiry: '', cvv: '' };
  bank: string = '';
  banks = ['HDFC BANK', 'SBI BANK', 'KOTAK BANK'];


  selectMethod(method: any, index: number) {
    this.selectedMethod = method;
    this.selectedMethodIndex = index;
  }

  processPayment() {
    console.log('Processing payment...');
  }

  isValidCardNumber(cardNumber: string): boolean {
    return cardNumber.length >= 16;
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


  beautyspa = {
    parlour_name: '',
    experience: '',
    opening_time: '',
    closing_time: '',
    closing_day: '',
    address: ''
  };

  @Input() images: { url: string }[] = [
    { url: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRY0N-xFW4v8QF0zJVqer0Nm8qGLSdPNUwthQ&s' },
    { url: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRY0N-xFW4v8QF0zJVqer0Nm8qGLSdPNUwthQ&s' },
    { url: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRY0N-xFW4v8QF0zJVqer0Nm8qGLSdPNUwthQ&s' }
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





