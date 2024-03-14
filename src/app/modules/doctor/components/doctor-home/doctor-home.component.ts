// import { Component, OnInit } from '@angular/core';
// import { Router } from '@angular/router';
// import { DoctorsService } from '../../services/doctors.service';

// @Component({
//   selector: 'app-doctor-home',
//   templateUrl: './doctor-home.component.html',
//   styleUrls: ['./doctor-home.component.css']
// })
// export class DoctorHomeComponent implements OnInit {
// goToDoctorList(arg0: any) {
// throw new Error('Method not implemented.');
// }
//   doctorsList: any;
  

//   constructor(private doctorsService: DoctorsService,private router:Router) {}

//   ngOnInit(): void {
//     this.getDoctors();
//   }

//   getDoctors(): void {
//     console.log(name);
//     this.doctorsService.getDoctors().subscribe(
//       data => {
//         this.doctorsList = data.body;
//         console.log(data.body);

      
//         localStorage.setItem('doctorsList', JSON.stringify(this.doctorsList));
//       },
//       error => {
//         console.error('Error fetching doctors:', error);
//       }
//     );
//   }

//   loadDoctors(id: number): void {
//     this.doctorsService.getDoctorsBySpecialization(id).subscribe(
//       data => {
//         console.log(data);
//         this.router.navigate(['/doctorlist', id]);
        
//       },
//       error => {
//         console.error('Error fetching doctors by specialization:', error);
//       }
//     );
//   }
  
//   images: string[] = [
    
//     '../../../../../assets/doctor-cover-image',
//   ];
// }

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

  loadDoctors(id: number): void {
    this.doctorsService.getDoctorsBySpecialization(id).subscribe(
      data => {
        
        console.log(data);
        this.router.navigate(['/doctorlist', id]);
      },
      error => {
        console.error('Error fetching doctors by specialization:', error);
      }
    );
  }

  images: string[] = [
    
        '../../../../../assets/doctor-cover-image',
      ];
    }
    