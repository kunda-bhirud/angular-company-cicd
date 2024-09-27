import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';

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
  

export class ElectricalService {
  private electriciansUrl = "https://4as64sgyv7.execute-api.us-east-1.amazonaws.com/devStage/getElectricalsSpecialization";
  private headers = new HttpHeaders({
    'x-api-key': 'YmbDRF7YsF6DZzjBweDHS8UtBaFB2IEV2AqaUmYm',
  });

 
  private detailsCache: { [key: number]: any } = {};
  specializationUrl: any;

  constructor(private http: HttpClient) {}

  getElectricians(): Observable<any> {
    return this.http.get<any>(this.electriciansUrl, { headers: this.headers }).pipe(
      tap((data: any) => console.log('Electricians data:', data)),
      catchError(error => {
        console.error('Error fetching electricians:', error);
        return throwError(error);
      })
    );
  }


  getElectriciansBySpecialization(specializationId: number): Observable<any> {
    // Ensure specializationId is valid before constructing the URL
    if (specializationId) {
      const url = `${this.specializationUrl}?specialization_id=${specializationId}`;
      console.log('Constructed URL:', url); // Debug log
      return this.http.get<any>(url).pipe(
        tap(data => console.log('Electricians by specialization:', data)),
        catchError(error => {
          console.error('Error fetching electricians by specialization:', error);
          return throwError(error);
        })
      );
    } else {
      console.error('Invalid specializationId:', specializationId);
      return throwError('Invalid specializationId');
    }
  }

  

  getElectricianDetails(id: number): Observable<any> {
    if (this.detailsCache[id]) {
      return of(this.detailsCache[id]);
    }
    const url = `${this.electriciansUrl}/details?id=${id}`;
    return this.http.get<any>(url, { headers: this.headers }).pipe(
      tap(data => {
        this.detailsCache[id] = data;
      }),
      catchError(error => {
        console.error('Error fetching electrician details:', error);
        return throwError(error);
      })
    );
  }
   // New method to get more electricians for pagination
   getMoreElectricians(startIndex: number, limit: number): Observable<any> {
    const url = `${this.electriciansUrl}?start=${startIndex}&limit=${limit}`;
    return this.http.get<any>(url, { headers: this.headers }).pipe(
      tap(data => console.log('More electricians data:', data)),
      catchError(error => {
        console.error('Error fetching more electricians:', error);
        return throwError(error);
      })
    );
   }  
}
