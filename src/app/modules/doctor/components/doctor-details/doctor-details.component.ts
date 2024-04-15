
import { Component, OnInit } from '@angular/core';
import { DoctorsService } from '../../services/doctors.service';
import { ActivatedRoute, Router } from '@angular/router';

@Component({
  selector: 'app-doctor-details',
  templateUrl: './doctor-details.component.html',
  styleUrls: ['./doctor-details.component.css']
})
export class DoctorDetailsComponent implements OnInit {
  hospitalDetails: any;
  pagedSections: any[] = []; 
  bookingFormVisible: any;
  hospitalService: any;
doctor: any;



 constructor(private route: ActivatedRoute ,private doctorsService: DoctorsService) { }

  parseServices(servicesString: string): string[] {
    return JSON.parse(servicesString);
  }
  ngOnInit(): void {
    this.getHospitalDetails(1);

  }
 
  toggleBookingFormVisibility(): void {
    this.bookingFormVisible = !this.bookingFormVisible;
  }
  getHospitalDetails(hospitalId: number): void {
    this.doctorsService.getHospitalDetails(1).subscribe(
      (data: { body: any; }) => {
        this.hospitalDetails = data.body;
        localStorage.setItem('HospitalDetails', JSON.stringify(this.hospitalDetails));
        console.log('Hospital Details:', this.hospitalDetails[0].offered_services);
      },
      (error: any) => {
        console.error('Error fetching hospital details:', error);
      }
    );
  }

  
}

