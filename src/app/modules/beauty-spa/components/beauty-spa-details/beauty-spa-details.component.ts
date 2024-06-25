import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { BeautySpaService } from '../../services/beauty-spa.service';

@Component({
  selector: 'app-beauty-spa-details',
  templateUrl: './beauty-spa-details.component.html',
  styleUrls: ['./beauty-spa-details.component.css']
})
export class BeautySpaDetailsComponent implements OnInit {
  salon: any = {
    image: "https://s3.amazonaws.com/s3beautyspainfo/image1.jpg",
    name: "Nayra Makeup Mantra",
    experience: "3 Years",
    address: "Pratap nagar Jalgaon"
  };
  closingDay: string = "Monday";
  closingDayColor: string = "red";
  parlour: any[] = []; // Initialize parlour as an array
  pagedSections: any[] = []; 
  ParlourDetails: any;

  constructor(private route: ActivatedRoute, private beautySpaService: BeautySpaService) { }

  ngOnInit(): void {
    this.getBeautyspaDetails(1); // Fetch parlour details using the ID
  }

  parseServices(servicesString: string): string[] {
    return JSON.parse(servicesString);
  }

  getBeautyspaDetails(parlourId: number): void {
    this.beautySpaService.getBeautyspaDetails(parlourId).subscribe(
      (data) => {
        this.parlour = data.body;
        localStorage.setItem('ParlourDetails', JSON.stringify(this.parlour)); // Corrected to save parlour
        console.log('Parlour Details:', this.parlour[0]?.offered_services);
      },
      (error) => {
        console.error('Error fetching parlour details:', error);
      }
    );
  }

  openWhatsApp(number: string) {
    window.open(`https://wa.me/${number}`, '_blank');
  }

  contact(number: string) {
    window.open(`tel:${number}`, '_blank');
  }
}
