import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable, of, throwError } from 'rxjs';
import { catchError, tap } from 'rxjs/operators';

@Injectable({
  providedIn: 'root'
})
export class PaintService {

    
  private paintUrl = "https://s5i1m616j0.execute-api.us-east-1.amazonaws.com/devStage/getPaintSpecialization";
  private headers = new HttpHeaders({
    'x-api-key': 'O0TpYAIuhI8Zp0w5SnG49ayXFnj6B1cqvA5VX3kd',
  });

  private electricalInfoUrl = "https://93gx73sybe.execute-api.us-east-1.amazonaws.com/devStage/getPaintInfo?specialization_id=1";
  private electricalInfokey = new HttpHeaders({
    'x-api-key': 'KvqqlGETKg6yo3Q3nqAeX2bEllhGyZRu9ydni8kc',
  });
  
  private elctricianDetailsUrl = "https://ayospvim4m.execute-api.us-east-1.amazonaws.com/devStage/getPaintDetails?id=1";
  private elctricianDetailskey = new HttpHeaders({
    'x-api-key': 'BRwKR6hC2H3KaobZhzSSH9slMUGDelTV7jClmKa9',
  });
  
 
  private electricalCache: { [key: string]: any } = {}; // Cache for electrical details
  
  constructor(private http: HttpClient) {}
 
  getElectricians(): Observable<any> {
    return this.http.get<any>(this.paintUrl, { headers: this.headers }).pipe(
      tap((data: any) => console.log('Paint data:', data)),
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


