// // import { Component, OnInit } from '@angular/core';
// // import { DoctorCategoryService } from '../../services/doctor-category.service';

// // @Component({
// //   selector: 'app-doctor-list',
// //   templateUrl: './doctor-list.component.html',
// //   styleUrls: ['./doctor-list.component.css']
// // })
// // export class DoctorListComponent implements OnInit {
// //   doctorCategory: any;

// //   constructor(private doctorCategoryService: DoctorCategoryService) { }

// //   ngOnInit(): void {
  
// //     this.getDoctors(); 
// //   }
  
// //   getDoctors(): void { 
// //     this.doctorCategoryService.getCategory(1)
// //       .subscribe(
// //         (id)=>{
// //           this.doctorCategoryService.getCategory(id)
// //         .subscribe(
// //         (data) => {
// //           this.doctorCategory = data.body;
// //           console.log(data.body);
// //         },
// //         (error) => {
// //           console.error('Error fetching doctors:', error);
// //         }
// //       );
// //   },
// //   (error)=>{console.error('Error fetching categoryId:', error);

// //   }
// //       );
// // }

// // }

// import { Component, OnInit } from '@angular/core';
// import { DoctorCategoryService } from '../../services/doctor-category.service';

// @Component({
//   selector: 'app-doctor-list',
//   templateUrl: './doctor-list.component.html',
//   styleUrls: ['./doctor-list.component.css']
// })
// export class DoctorListComponent implements OnInit {
//   doctorCategory: any;

//   constructor(private doctorCategoryService: DoctorCategoryService) { }

//   ngOnInit(): void {
//     this.getDoctors(); 
//   }
  
//   getDoctors(): void { 
//     this.doctorCategoryService.getCategory(1).subscribe(
//       (data) => {
//         this.doctorCategory = data.body;
//         console.log(data.body);
//       },
//       (error) => {
//         console.error('Error fetching doctors:', error);
//       }
//     );
//   }
// }


import { Component } from '@angular/core';
import { DoctorsService } from '../../services/doctors.service';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-doctor-list',
  templateUrl: './doctor-list.component.html',
  styleUrls: ['./doctor-list.component.css']
})
export class DoctorListComponent {
  doctors: any[] = [];
  

  constructor(private route: ActivatedRoute, private doctorService: DoctorsService){}

  ngOnInit(): void{
    this.route.paramMap.subscribe(params =>{
      const specializationIdString = params.get('specializationId');
      if (specializationIdString !== null) {
        const specializationId = +specializationIdString;
        this.loadDoctors(specializationId);
      }
    });
  }
  private loadDoctors(specializationId: number): void{
    this.doctorService.getDoctorsBySpecialization(specializationId)
    .subscribe(doctors => this.doctors = doctors)
  }
}
