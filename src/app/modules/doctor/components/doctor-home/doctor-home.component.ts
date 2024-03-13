// import { Component, OnInit } from '@angular/core';
// import { Router } from '@angular/router';
// import { DoctorsService } from '../../../../services/doctors.service';

// @Component({
//   selector: 'app-doctor-home',
//   templateUrl: './doctor-home.component.html',
//   styleUrls: ['./doctor-home.component.css']
// })
// export class DoctorHomeComponent implements OnInit {
//   doctorsList: any;

//   constructor(private doctorsService: DoctorsService, private router: Router) {}

//   ngOnInit(): void {}

//   goToDoctorList(specialization_id: number) {
//     console.log(specialization_id);
//     this.getDoctors()
//   }

//   getDoctors(): void {
//     this.doctorsService.getDoctors().subscribe( 
//       data => {
//         this.doctorsList = data.body;
//         console.log(data.body);
//         localStorage.setItem('doctorsList', JSON.stringify(this.doctorsList));
//         this.router.navigate(['/cardiologistList']); 
//       },
//       error => {
//         console.error('Error fetching doctors:', error);
//       }
//     );
//   }

//   images: string[] = ['../../../../../assets/doctor-cover-image'];
// }


// import { Component, OnInit } from '@angular/core';
// import { Router } from '@angular/router';
// import { DoctorsService } from '../../../../services/doctors.service';

// @Component({
//   selector: 'app-doctor-home',
//   templateUrl: './doctor-home.component.html',
//   styleUrls: ['./doctor-home.component.css']
// })
// export class DoctorHomeComponent implements OnInit {
//   doctorsList: any;
// images: any;

//   constructor(private doctorsService: DoctorsService, private router: Router) {}

//   ngOnInit(): void {
//     this.getDoctors();
//   }

//   goToDoctorList(specialization_id: number): void {
//     console.log(specialization_id);
//     this.router.navigate(['/cardiologistList']);
//   }

//   getDoctors(): void {
//     this.doctorsService.getDoctors().subscribe(
//       data => {
//         this.doctorsList = data;
//         console.log(this.doctorsList);
//       },
//       error => {
//         console.error('Error fetching doctors:', error);
//       }
//     );
//   }
  
// }

// import { Component, OnInit } from '@angular/core';
// import { Router } from '@angular/router';
// import { DoctorsService } from '../../../../services/doctors.service';

// @Component({
//   selector: 'app-doctor-home',
//   templateUrl: './doctor-home.component.html',
//   styleUrls: ['./doctor-home.component.css']
// })
// export class DoctorHomeComponent implements OnInit {
//   doctorsList: any;
//   // images: any;

//   constructor(private doctorsService: DoctorsService, private router: Router) {}

//   ngOnInit(): void {
//     this.getDoctors();
//   }

//   goToDoctorList(specialization_id: number): void {
//     console.log(specialization_id);
//     this.router.navigate(['/cardiologistList']);
//   }

//   getDoctors(): void {
//     this.doctorsService.getDoctors(5).subscribe(
//       data => {
//         this.doctorsList = data.body;
//         console.log(this.doctorsList);
//       },
//       error => {
//         console.error('Error fetching doctors:', error);
//       }
//     );
//   }
//   images: string[] = ['../../../../../assets/doctor-cover-image'];
// }


import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { DoctorsService } from '../../services/doctors.service';

@Component({
  selector: 'app-doctor-home',
  templateUrl: './doctor-home.component.html',
  styleUrls: ['./doctor-home.component.css']
})
export class DoctorHomeComponent implements OnInit {
goToDoctorList(arg0: any) {
throw new Error('Method not implemented.');
}
  doctorsList: any;
  

  constructor(private doctorsService: DoctorsService,private router:Router) {}

  ngOnInit(): void {
    this.getDoctors();
  }

  getDoctors(): void {
    console.log(name);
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
        this.router.navigate(['/doctorlist']);
        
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

