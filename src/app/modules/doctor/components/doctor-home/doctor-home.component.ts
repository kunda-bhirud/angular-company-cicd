
import { Component, OnInit } from '@angular/core';
import { DoctorsService } from '../../services/doctors.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-doctor-home',
  templateUrl: './doctor-home.component.html',
  styleUrls: ['./doctor-home.component.css']
})
export class DoctorHomeComponent implements OnInit {
  filterData = { searchTerm: '', category: '' };
  doctorsList: any;
  originalDoctorsList: any;
  doctor: any;
  showSearchCategory: boolean = false;
  showLoading: boolean = true;


  constructor(private doctorsService: DoctorsService, private router: Router) {} 

  ngOnInit(): void {
    this.getDoctors();
  }

  getDoctors(): void {
    this.doctorsService.getDoctors().subscribe(
      data => {
        this.doctorsList = data.body;
        localStorage.setItem('doctorsData', JSON.stringify(this.doctorsList));
        this.originalDoctorsList = data.body;
        this.showLoading = false; 
      },
      error => {
        console.error('Error fetching doctors:', error);
      }
    );
  }

  filterDoctors(): void {
    if (this.filterData.searchTerm.trim() !== '') {
      this.doctorsList = this.originalDoctorsList.filter((doctor: { name: string }) =>
        doctor.name.toLowerCase().includes(this.filterData.searchTerm.toLowerCase())
      );
      this.showSearchCategory = true;
    } else {
      this.doctorsList = this.originalDoctorsList;
      this.showSearchCategory = false;
    }
  }

  onSearchServiceEntered(searchvalue: string): void {
    this.filterData.searchTerm = searchvalue.toLowerCase(); // Update searchTerm
    this.filterDoctors();
  }

  loadDoctors(Specialization_id: number): void {
    this.doctorsService.getDoctorsBySpecialization(Specialization_id).subscribe(
      data => {       
        console.log("doctor-home load doctor",data);
        this.router.navigate(['/doctorlist', Specialization_id]);
      },
      error => {
        console.error('Error fetching doctors by specialization:', error);
      }
    );
  }
  
  
  images: string[] = [
    '../../../../../assets/doctor.jpeg',
  ];
}
