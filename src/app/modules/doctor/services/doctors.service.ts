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
import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable, throwError } from 'rxjs';
import { catchError } from 'rxjs/operators';

@Injectable({
  providedIn: 'root'
})
export class DoctorsService {
  private url = "https://jjpty5y8f3.execute-api.us-east-1.amazonaws.com/devStage/getSpecialization";
  private headers = new HttpHeaders({
    'x-api-key': 'xzHachJqBw1QfLqjanC8eGvAagry8vW8G2CHmCcd',
  });

  constructor(private http: HttpClient) {}

  getDoctors(): Observable<any> {
    return this.http.get<any>(this.url, { headers: this.headers }).pipe(
      catchError(error => {
        
        console.error('Error fetching doctors:', error);
        return throwError(error);
      })
    );
  }
}