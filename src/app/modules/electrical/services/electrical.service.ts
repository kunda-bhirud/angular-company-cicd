import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable, of, throwError } from 'rxjs';
import { catchError, tap } from 'rxjs/operators';

@Injectable({
  providedIn: 'root'
})
export class electricalService {
  
  
  private electricalInfoUrl = "https://4as64sgyv7.execute-api.us-east-1.amazonaws.com/devStage/getElectricalsInfo?specialization_id=1&sub_specialization_id=5";
  private electricalInfokey = new HttpHeaders({
    'x-api-key': 'YmbDRF7YsF6DZzjBweDHS8UtBaFB2IEV2AqaUmYm',
  });
  // private hospitalDetailsUrl = "https://z6ejcqi447.execute-api.us-east-1.amazonaws.com/devStage/getHospitalDetails?id=";
  // private hospitalDetailskey = new HttpHeaders({
  //   'x-api-key': 'J84A8nxPTM7KDvLl5vHuwfKFfwBN7R11G7Nlt570',
  // });

  private electricalCache: { [key: string]: any } = {}; // Cache for electrical details
  
  constructor(private http: HttpClient) {}
  getElectricals(): Observable<any> {
    return this.http.get<any>(`${this.electricalInfoUrl}/list`); // Replace with your endpoint
  }

  // Implement the method to return an observable that fetches electrical data
  // getMoreElectrical(): Observable<any[]> {
  //   return this.http.get<any[]>(this.electricalUrl);
  // }
  // Method to fetch electrical information by specialization and subspecialization IDs
  getElectricalBySpecialization(specialization_id: number): Observable<any> {
    const url = `${this.electricalInfoUrl}${specialization_id}`;
    return this.http.get<any>(url, { headers: this.electricalInfokey }).pipe(
      tap(data => console.log('Electrical by specialization:', data)), // Log the response
      catchError(error => {
        console.error('Error fetching electrical by specialization:', error);
        return throwError(error);
      })
    );
  }
  // private hospitalDetailsCache: { [key: number]: any } = {};
  // getHospitalDetails(hospitalDetailsId: number): Observable<any> {
  //   // Check if the details are already cached
  //   if (this.hospitalDetailsCache[hospitalDetailsId]) {
  //     return of(this.hospitalDetailsCache[hospitalDetailsId]);
  //   }

  //   // If not cached, make the HTTP request
  //   const url = `${this.hospitalDetailsUrl}${hospitalDetailsId}`;
  //   return this.http.get<any>(url, { headers: this.hospitalDetailskey }).pipe(
  //     tap(data => {
  //       this.hospitalDetailsCache[hospitalDetailsId] = data; // Cache the data
  //     }),
  //     catchError(error => {
  //       console.error('Error fetching hospital details:', error);
  //       return throwError(error);
  //     })
  //   );
  }
  

