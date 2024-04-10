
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

<<<<<<< HEAD


 constructor(private route: ActivatedRoute ,private doctorsService: DoctorsService) { }

=======
constructor(private doctorsService: DoctorsService, private router: Router) {}
>>>>>>> ac6c81e683ea328607f179a7385a12138c0fbe95
  parseServices(servicesString: string): string[] {
    return JSON.parse(servicesString);
  }
  ngOnInit(): void {
<<<<<<< HEAD
    this.getHospitalDetails(1);

=======
    this.getHospitalDetails(1)
>>>>>>> ac6c81e683ea328607f179a7385a12138c0fbe95
  }
 
  toggleBookingFormVisibility(): void {
    this.bookingFormVisible = !this.bookingFormVisible;
  }
  getHospitalDetails(hospitalId: number): void {
    this.doctorsService.getHospitalDetails(1).subscribe(
      (data: { body: any; }) => {
        this.hospitalDetails = data.body;
<<<<<<< HEAD
        localStorage.setItem('HospitalDetails', JSON.stringify(this.hospitalDetails));
=======
>>>>>>> ac6c81e683ea328607f179a7385a12138c0fbe95
        console.log('Hospital Details:', this.hospitalDetails[0].offered_services);
      },
      (error: any) => {
        console.error('Error fetching hospital details:', error);
      }
    );
  }

  
}

