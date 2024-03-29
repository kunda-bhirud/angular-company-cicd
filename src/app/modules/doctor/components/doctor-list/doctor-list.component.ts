
import { Component, Input, OnInit } from '@angular/core';
import { DoctorsService } from '../../services/doctors.service';
import { ActivatedRoute } from '@angular/router';
import { Subscription, interval } from 'rxjs';

@Component({
  selector: 'app-doctor-list',
  templateUrl: './doctor-list.component.html',
  styleUrls: ['./doctor-list.component.css']
})
export class DoctorListComponent implements OnInit {
  doctorsList: any;
  doctorId: any;

  @Input() images: { url: string }[] = [];
  currentIndex = 0;
  private intervalSubscription: Subscription | undefined;
  router: any;
doctors: any;
  
  constructor(private route: ActivatedRoute, private doctorService: DoctorsService) { }

  ngOnInit(): void {
    this.route.paramMap.subscribe(params => {
      this.doctorId = params.get('specializationId');
      if (this.doctorId) {
        this.getSpecialization(parseInt(this.doctorId));
      } else {
        this.getDoctors();
      }
    });
    this.startAutoScroll();
  }
  getDoctors(): void {
    this.doctorService.getDoctors().subscribe(
      data => {
        this.doctorsList = data;
        console.log('Doctors List:', this.doctorsList);
      },
      error => {
        console.error('Error fetching doctors:', error);
      }
    );
  }
goToDoctorDetails(doctorId: number): void {
  this.router.navigate(['doctordetails', doctorId]); // Ensure doctorId is not undefined
}
  getSpecialization(specializationId: number): void {
    this.doctorService.getDoctorsBySpecialization(specializationId).subscribe(
      data => {
        this.doctorsList = data.body;
        console.log('Doctors by specialization:', this.doctorsList);
      },
      error => {
        console.error('Error fetching doctors by specialization:', error);
      }
    );
  }

  ngOnDestroy() {
    this.stopAutoScroll();
  }

  startAutoScroll() {
    this.intervalSubscription = interval(5000).subscribe(() => {
      this.nextSlide();
    });
  }
 // In DoctorListComponent
 viewDoctorDetails(doctorId: number): void {
  this.router.navigate(['/doctors', doctorId]); // Corrected route navigation
}
  stopAutoScroll() {
    if (this.intervalSubscription) {
      this.intervalSubscription.unsubscribe();
    }
  }

  nextSlide() {
    this.currentIndex = (this.currentIndex + 1) % this.images.length;
  }

  prevSlide() {
    this.currentIndex = this.currentIndex > 0 ? this.currentIndex - 1 : this.images.length - 1;
  }


}
