import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { catchError, Observable, of, tap, throwError } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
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
