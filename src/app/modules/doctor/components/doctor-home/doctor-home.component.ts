import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { DoctorCategoryService } from '../../services/doctor-category.service';

@Component({
  selector: 'app-doctor-home',
  templateUrl: './doctor-home.component.html',
  styleUrls: ['./doctor-home.component.css']
})
export class DoctorHomeComponent implements OnInit {
  doctorsList: any;
cardiologistList: any;
cardiologist: any;
  constructor(private DoctorCategoryService: DoctorCategoryService,private router: Router) {}

  ngOnInit(): void {
    
  }
  getCategory(id: number): void {
    this.DoctorCategoryService.getCategory(id).subscribe(
      data => {
        this.doctorsList = data.body;
        console.log(data.body);
        localStorage.setItem('doctorsList', JSON.stringify(this.doctorsList));
        this.router.navigate(['/cardiologistList']); 
      },
      error => {
        console.error('Error fetching doctors:', error);
      }
    );
  }
  
  goToDoctorList(specialization_id: number) {
    console.log(specialization_id);
    this.getCategory(specialization_id);
  }
  

  images: string[] = [
    
    '../../../../../assets/doctor-cover-image',
  ];
   

  
}