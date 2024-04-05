import { Component } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { SalonService } from '../../services/salon.service';

@Component({
  selector: 'app-salon-details',
  templateUrl: './salon-details.component.html',
  styleUrls: ['./salon-details.component.css']
})
export class SalonDetailsComponent {
  salon: any = {
    image: "https://s3.amazonaws.com/s3salonsinfo/image1.jpg",
    name: "Ajay Salons",
    experience: "5 Years",
    address: "Raj nagar Bhusawal"
  };
  closingDay: string = "Monday";
  closingDayColor: string = "red";
  parlour: any;
  pagedSections: any[] = []; 
  ParlourDetails: any;
 

  constructor(private route: ActivatedRoute, private SalonService: SalonService) { }

  ngOnInit(): void {
 
      this.getSalonDetails(1); // Fetch parlour details using the ID
    
  }
  parseServices(servicesString: string): string[] {
    return JSON.parse(servicesString);
  }

  getSalonDetails(parlourId: number): void {
    this.SalonService.getSalonDetails(1).subscribe(
      (data) => {
        this.parlour = data.body;
        localStorage.setItem('salonDetails', JSON.stringify(this.ParlourDetails));
        console.log('salon Details:', this.parlour[0].offered_services);
      },
      (error) => {
        console.error('Error fetching salon details:', error);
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
