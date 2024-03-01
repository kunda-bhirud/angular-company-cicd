import { Component } from '@angular/core';

@Component({
  selector: 'app-beauty-spa-list',
  templateUrl: './beauty-spa-list.component.html',
  styleUrls: ['./beauty-spa-list.component.css']
})
export class BeautySpaListComponent {
  spaList: string[] = [
    'Facial Treatments',
    'Body spa',
    'Holistic Spa',
    'Hot Stone Massage',
    'Swedish Massage ',
    'Nail Treatments',
    'Hair Care Treatments',
    'Hair Removal',
    'Cryotherapy & Cold Therapy',
    'Traditional Ayurvedic Treatments',
    'Body wraps',
    'Medi-spa',
    'Thermal/Mineral Springs Spa',
    'Sweet Dreams spa',
    'Serenity Spa'
  ];
}
