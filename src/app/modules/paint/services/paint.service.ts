import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable, of, throwError } from 'rxjs';
import { catchError, tap } from 'rxjs/operators';

@Injectable({
  providedIn: 'root'
})
export class PaintService {

    
  private electriciansUrl = "https://4as64sgyv7.execute-api.us-east-1.amazonaws.com/devStage/getElectricalsSpecialization";
  private headers = new HttpHeaders({
    'x-api-key': 'YmbDRF7YsF6DZzjBweDHS8UtBaFB2IEV2AqaUmYm',
  });

  private electricalInfoUrl = "https://4as64sgyv7.execute-api.us-east-1.amazonaws.com/devStage/getElectricalsInfo?specialization_id=1&sub_specialization_id=5";
  private electricalInfokey = new HttpHeaders({
    'x-api-key': 'YmbDRF7YsF6DZzjBweDHS8UtBaFB2IEV2AqaUmYm',
  });
  
  private elctricianDetailsUrl = "https://4as64sgyv7.execute-api.us-east-1.amazonaws.com/devStage/getElectricalsDetails?id=11";
  private elctricianDetailskey = new HttpHeaders({
    'x-api-key': 'YmbDRF7YsF6DZzjBweDHS8UtBaFB2IEV2AqaUmYm',
  });
  
 
  private electricalCache: { [key: string]: any } = {}; // Cache for electrical details
  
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
  
 

// Method to fetch electrician details by ID
getElectricianDetails(electricianDetailsId: number): Observable<any> {
  // Check if the details are already cached
  if (this.electricalCache[electricianDetailsId]) {
    return of(this.electricalCache[electricianDetailsId]);
  }

  // Form the URL with the electricianDetailsId
  const url = `${this.elctricianDetailsUrl}?id=${electricianDetailsId}`; // Use query parameter
  return this.http.get<any>(url, { headers: this.elctricianDetailskey }).pipe(
    tap(data => {
      this.electricalCache[electricianDetailsId] = data; // Cache the data
    }),
    catchError(error => {
      console.error('Error fetching electrician details:', error);
      return throwError(error);
    })
  );
}


}


