import { Component, OnInit } from '@angular/core';
import { DoctorCategoryService } from '../../services/doctor-category.service';

@Component({
  selector: 'app-doctor-list',
  templateUrl: './doctor-list.component.html',
  styleUrls: ['./doctor-list.component.css']
})
export class DoctorListComponent implements OnInit {
  doctorCategory: any;

  constructor(private doctorCategoryService: DoctorCategoryService) { }

  ngOnInit(): void {
  
    this.getDoctors(); 
  }
  
  getDoctors(): void { 
    this.doctorCategoryService.getCategory(1)
      .subscribe(
        (data) => {
          this.doctorCategory = data.body;
          console.log(data.body);
        },
        (error) => {
          console.error('Error fetching doctors:', error);
        }
      );
  }
}


