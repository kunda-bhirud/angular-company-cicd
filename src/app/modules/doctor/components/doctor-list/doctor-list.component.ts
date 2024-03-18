
import { Component, OnInit } from '@angular/core';
import { DoctorsService } from '../../services/doctors.service';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-doctor-list',
  templateUrl: './doctor-list.component.html',
  styleUrls: ['./doctor-list.component.css']
})
export class DoctorListComponent implements OnInit {
  doctorsList: any;
  doctorId: any;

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
}
