// import { Component } from '@angular/core';
// import {DoctorsService} from '../../../../services/doctors.service'
// @Component({
//   selector: 'app-doctor-home',
//   templateUrl: './doctor-home.component.html',
//   styleUrls: ['./doctor-home.component.css']
// })
// export class DoctorHomeComponent {
//   doctorsList: any = [
//     // 'Cardiologist',
//     // 'Dermatologist',
//     // 'Endocrinologist',
//     // 'Gastroenterologist',
//     // 'Neurologist',
//     // 'Oncologist',
//     // 'Orthopedic Surgeon',
//     // 'Pediatrician',
//     // 'Psychiatrist',
//     // 'Pulmonologist',
//     // 'Rheumatologist',
//     // 'Urologist'
//   ];
//   users: any;
  
//   constructor(private doctors:DoctorsService)
//   {
//     doctors.users().subscribe((data)=>{
//       console.warn("data",data);
//       this.doctorsList=data
//     });
   
//   }
// }


// component.ts
// import { Component, OnInit } from '@angular/core';
// import { DoctorsService } from '../../../../services/doctors.service';

// @Component({
//   selector: 'app-doctor-home',
//   templateUrl: './doctor-home.component.html',
//   styleUrls: ['./doctor-home.component.css']
// })
// export class DoctorHomeComponent implements OnInit {
// doctorsList: any;

// constructor(private doctorsService: DoctorsService) {}
//   ngOnInit(): void {
//     this.getDoctors();
//   }
// getDoctors(): void {
//   this.doctorsService.getDoctors().subscribe(
//     data => {
//       this.doctorsList = data.body;
//       console.log(data.body);
//     }
 
//   );
// }
// }

import { Component, OnInit } from '@angular/core';
import { DoctorsService } from '../../../../services/doctors.service';

@Component({
  selector: 'app-doctor-home',
  templateUrl: './doctor-home.component.html',
  styleUrls: ['./doctor-home.component.css']
})
export class DoctorHomeComponent implements OnInit {
  doctorsList: any;


  constructor(private doctorsService: DoctorsService) {}

  ngOnInit(): void {
    this.getDoctors();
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
  images: string[] = [
    
    '../../../../../assets/doctor-cover-image',
  ];
}