// Import necessary modules and components
import { Component, OnInit } from '@angular/core';
import { DoctorsService } from '../../services/doctors.service';
import { ActivatedRoute } from '@angular/router';
@Component({
  selector: 'app-doctor-details',
  templateUrl: './doctor-details.component.html',
  styleUrls: ['./doctor-details.component.css']
})
export class DoctorDetailsComponent implements OnInit {
  hospitalDetails: any;

  constructor(private route: ActivatedRoute ,private doctorsService: DoctorsService) { }

  parseServices(servicesString: string): string[] {
    return JSON.parse(servicesString);
  }
  ngOnInit(): void {
    this.getHospitalDetails(1)
  }

  getHospitalDetails(hospitalId: number): void {
    this.doctorsService.getHospitalDetails(1).subscribe(
      (data) => {
        this.hospitalDetails = data.body;

        console.log('Hospital Details:', this.hospitalDetails[0].offered_services);
      },
      (error) => {
        console.error('Error fetching hospital details:', error);
      }
    );
  }
}