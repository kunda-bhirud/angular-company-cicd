

import { Component, OnInit } from '@angular/core';
import { DoctorsService } from '../../services/doctors.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-doctor-home',
  templateUrl: './doctor-home.component.html',
  styleUrls: ['./doctor-home.component.css']
})
export class DoctorHomeComponent implements OnInit {
  doctorsList: any;

  constructor(private doctorsService: DoctorsService, private router: Router) {}

  ngOnInit(): void {
    const storedData = localStorage.getItem('doctorsList');
    if (storedData) {
      // Data found in localStorage, parse and use it
      this.doctorsList = JSON.parse(storedData);
    } else {
      // Data not found in localStorage, fetch from API
      this.getDoctors();
    }
  }

  getDoctors(): void {
    this.doctorsService.getDoctors().subscribe(
      data => {
        this.doctorsList = data.body;
        console.log(data.body);
        
        localStorage.setItem('doctorsList', JSON.stringify(this.doctorsList));
      },
      error => {
        console.error('Error fetching doctors:', error);
      }
    );
  }

  loadDoctors(id: number): void {
        this.router.navigate(['/doctorlist', id]);
  }

  images: string[] = [
    '../../../../../assets/doctor-cover-image',
  ];
}
