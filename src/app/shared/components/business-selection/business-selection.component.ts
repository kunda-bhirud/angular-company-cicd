import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';

interface BusinessOption {
  type: string;
  imgSrc: string;
  alt: string;
  label: string;
}

@Component({
  selector: 'app-business-selection',
  templateUrl: './business-selection.component.html',
  styleUrls: ['./business-selection.component.css'],
  
})
export class BusinessSelectionComponent implements OnInit {
  searchQuery: string = '';
  businessOptions: BusinessOption[] = [
    { type: 'hospital', imgSrc: '../../../../assets/doctor.png', alt: 'Hospital', label: 'Hospital' },
    { type: 'restaurant', imgSrc: '../../../../assets/coffee.png', alt: 'Restaurant', label: 'Restaurant' },
    { type: 'beautyShop', imgSrc: '../../../../assets/facial-treatment.png', alt: 'Beauty Shop', label: 'Beauty Shop' },
    { type: 'salon', imgSrc: '../../../../assets/barbershop.png', alt: 'Salon', label: 'Salon' }
  ];
  filteredOptions: BusinessOption[] = [];

  constructor(private router: Router) { }

  ngOnInit() {
    this.filteredOptions = this.businessOptions; // Initialize filteredOptions
  }

  selectBusiness(businessType: string) {
    switch (businessType) {
      case 'hospital':
        this.router.navigate(['/add-business']);
        break;
      case 'restaurant':
        this.router.navigate(['/restaurant-registration']);
        break;
      case 'beautyShop':
        this.router.navigate(['/beautySpa-registration']);
        break;
      case 'salon':
        this.router.navigate(['/salon-registration']);
        break;
      default:
        // Handle navigation for other business types if needed
        break;
    }
  }

  filterBusinessOptions() {
    
    if (this.searchQuery.trim() === '') {
      this.filteredOptions = this.businessOptions;
    } else {
      this.filteredOptions = this.businessOptions.filter(option =>
        option.label.toLowerCase().includes(this.searchQuery.toLowerCase())
      );
    }
  }
}
