// import { Host, Injectable } from '@angular/core';
// import { HttpClient} from '@angular/common/http' ;
// import { HttpHeaders } from '@angular/common/http';

// @Injectable({
//   providedIn: 'root'
// })
// export class DoctorsService {
// headers = new HttpHeaders({

//   'x-api-key':'xzHachJqBw1QfLqjanC8eGvAagry8vW8G2CHmCcd',
// });
//   url="https://jjpty5y8f3.execute-api.us-east-1.amazonaws.com/devStage/getSpecialization";
//   constructor(private http:HttpClient) {}
//   users()
//   {
//     return this.http.get(this.url,{headers : this.headers})
//   }
// }

// services.ts
// import { Injectable } from '@angular/core';
// import { HttpClient, HttpHeaders } from '@angular/common/http';
// import { Observable, throwError } from 'rxjs';
// import { catchError } from 'rxjs/operators';

// @Injectable({
//   providedIn: 'root'
// })
// export class DoctorsService {
//   private url = "https://rmzdo66v2a.execute-api.us-east-1.amazonaws.com/default/getHospitalInfo?Specialization_id=1";
//   private headers = new HttpHeaders({
//     'x-api-key': 'y207lEtbfB2a55AS4kKhj9AqrxNEM7Sh7BFWReNq',
//   });

//   constructor(private http: HttpClient) {}

//   getDoctors(): Observable<any> {
//     return this.http.get<any>(this.url, { headers: this.headers }).pipe(
//       catchError(error => {
        
//         console.error('Error fetching doctors:', error);
//         return throwError(error);
//       })
//     );
//   }
// }


// import { Injectable } from '@angular/core';
// import { HttpClient, HttpHeaders, HttpParams } from '@angular/common/http';
// import { Observable, throwError } from 'rxjs';
// import { catchError } from 'rxjs/operators';

// @Injectable({
//   providedIn: 'root'
// })
// export class DoctorsService {
//   private url = "https://jjpty5y8f3.execute-api.us-east-1.amazonaws.com/devStage/getSpecialization";
//   private headers = new HttpHeaders({
//     'x-api-key': 'xzHachJqBw1QfLqjanC8eGvAagry8vW8G2CHmCcd',
//   });

//   constructor(private http: HttpClient) {}

//   getDoctors(specialization_id: number): Observable<any> {
//     const params = new HttpParams().set('Specialization_id', specialization_id.toString());
//     return this.http.get<any>(this.url, { headers: this.headers, params: params }).pipe(
//       catchError(error => {
//         console.error('Error fetching doctors:', error);
//         return throwError(error);
//       })
//     );
//   }
// }

// doctors.service.ts
import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable, throwError } from 'rxjs';
import { catchError } from 'rxjs/operators';

@Injectable({
  providedIn: 'root'
})
export class DoctorsService {
  private doctorsUrl = "https://jjpty5y8f3.execute-api.us-east-1.amazonaws.com/devStage/getSpecialization";
  private headers = new HttpHeaders({
    'x-api-key': 'xzHachJqBw1QfLqjanC8eGvAagry8vW8G2CHmCcd',
  });

  private hospitalUrl =  "https://7an35j28de.execute-api.us-east-1.amazonaws.com/devStage/getHospitalInfo?Specialization_id=1";
  private hospitalkey = new HttpHeaders({
    'x-api-key':'Qu26keZtFV5Denwn7olEu2seDjGwxHW623tBa1tW',
    
  })
  SpecializationList: any;

  constructor(private http: HttpClient) { }

  getDoctors(): Observable<any> {
    return this.http.get<any>(this.doctorsUrl, { headers: this.headers }).pipe(
      catchError(error => {
        console.error('Error fetching doctors:', error);
        return throwError(error);
      })
    );
  }
  getDoctorsBySpecialization(specializationId: number): Observable<any[]> {
    console.log(specializationId);
    const url = `${this.hospitalUrl}`; 
    return this.http.get<any[]>(url, { headers: this.hospitalkey}).pipe(
      catchError(error => {
        console.error('Error fetching doctors by specialization:', error);
        return throwError(error);
      })
    );
  } 
}