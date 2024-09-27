
import { Component, OnInit } from '@angular/core';
import { electricalService } from '../../services/electrical.service';
import { ActivatedRoute, Router } from '@angular/router';
import { CommonModule } from '@angular/common';
@Component({
  selector: 'app-electrical-details',
  standalone: true,
  imports: [CommonModule,],
  templateUrl: './electrical-details.component.html',
  styleUrl: './electrical-details.component.css'
})
export class ElectricalDetailsComponent  implements OnInit{
    hospitalDetails: any[] = [];  // Initialize as an empty array
    pagedSections: any[] = []; 
    bookingFormVisible: boolean = false;
  
    constructor(private route: ActivatedRoute, private electricalService: electricalService) { }
  
    parseServices(servicesString: string): string[] {
      return JSON.parse(servicesString);
    }
  
     ngOnInit(): void {
    //   this.getHospitalDetails(1);
     }
  
    // toggleBookingFormVisibility(): void {
    //   this.bookingFormVisible = !this.bookingFormVisible;
    // }
  
    // getHospitalDetails(hospitalId: number): void {
    //   this.electricalService.getHospitalDetails(hospitalId).subscribe(
    //     (data: { body: any; }) => {
    //       this.hospitalDetails = data.body || [];
    //       localStorage.setItem('HospitalDetails', JSON.stringify(this.hospitalDetails));
    //       console.log('Hospital Details:', this.hospitalDetails[0]?.offered_services);
    //     },
    //     (error: any) => {
    //       console.error('Error fetching hospital details:', error);
    //     }
    //   );
    // }
  }
