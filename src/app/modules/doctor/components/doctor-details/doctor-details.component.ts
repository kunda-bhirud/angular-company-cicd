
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
  pagedSections: any[] = []; 
  bookingFormVisible: any;
  hospitalService: any;
doctor: any;

<<<<<<< HEAD


 constructor(private route: ActivatedRoute ,private doctorsService: DoctorsService) { }

  parseServices(servicesString: string): string[] {
    return JSON.parse(servicesString);
=======
  parseServices(servicesString: string): string[] {
    return JSON.parse(servicesString);
  }
  ngOnInit(): void {
    this.getHospitalDetails(1)
>>>>>>> b02748918b96ec4eda76b3de52d1bcdea66c2aa2
  }
  ngOnInit(): void {
    this.getHospitalDetails(1);

  }
  toggleBookingFormVisibility(): void {
    this.bookingFormVisible = !this.bookingFormVisible;
  }
  getHospitalDetails(hospitalId: number): void {
    this.doctorsService.getHospitalDetails(1).subscribe(
      (data) => {
        this.hospitalDetails = data.body;
<<<<<<< HEAD
        localStorage.setItem('HospitalDetails', JSON.stringify(this.hospitalDetails));
=======

>>>>>>> b02748918b96ec4eda76b3de52d1bcdea66c2aa2
        console.log('Hospital Details:', this.hospitalDetails[0].offered_services);
      },
      (error) => {
        console.error('Error fetching hospital details:', error);
      }
    );
  }

  
}

