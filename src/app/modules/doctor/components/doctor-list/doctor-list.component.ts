
//doctor-list.component.ts

import { Component } from '@angular/core';
import { DoctorsService } from '../../services/doctors.service';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-doctor-list',
  templateUrl: './doctor-list.component.html',
  styleUrls: ['./doctor-list.component.css']
})
export class DoctorListComponent {

doctorsList: any;
  doctorList: any[] = [];
loadDoctors: any;
  constructor(private route: ActivatedRoute, private doctorService: DoctorsService){}

  ngOnInit(): void{
  
  }
  getSpecialization(specializationId: number): void{
    this.doctorService.getDoctorsBySpecialization(specializationId)
    .subscribe(doctors => this.doctorList = doctors)
  }
  
}
