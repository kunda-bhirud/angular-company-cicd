import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable, of, throwError } from 'rxjs';
import { catchError, tap } from 'rxjs/operators';
import { BehaviorSubject } from 'rxjs';

import { ElectricalApiResponse,ElectricalUserType } from '../electrical-interface';
@Injectable({
  providedIn: 'root'
})
export class ElectricalService {
  
  private electriciansUrl = "https://er9u0t1ftg.execute-api.ap-south-1.amazonaws.com/devStage/getElectricalsSpecialization";
  private headers = new HttpHeaders({
    'x-api-key': 'jxK1bKBOYQLD4ZZn9B6i1mQl20BGhvQ3TBippZq6',
  });

  private electricalInfoUrl = "https://er9u0t1ftg.execute-api.ap-south-1.amazonaws.com/devStage/getElectricalsInfo?specialization_id=101";
  private electricalInfokey = new HttpHeaders({
    'x-api-key': 'jxK1bKBOYQLD4ZZn9B6i1mQl20BGhvQ3TBippZq6',
  });
  
  private elctricianDetailsUrl = "https://4as64sgyv7.execute-api.us-east-1.amazonaws.com/devStage/getElectricalsDetails?id=11";
  private elctricianDetailskey = new HttpHeaders({
    'x-api-key': 'jxK1bKBOYQLD4ZZn9B6i1mQl20BGhvQ3TBippZq6',
  });
  
 
  private electricalCache: Record<string, ElectricalApiResponse> = {}; // Cache for electrical details
  
  constructor(private http: HttpClient) {}
 
  getElectricians(): Observable<ElectricalApiResponse> {
    return this.http.get<ElectricalApiResponse>(this.electriciansUrl, { headers: this.headers }).pipe(
      tap((data: ElectricalApiResponse) => console.log('Electricians data:', data)),
      catchError(error => {
        console.error('Error fetching electricians:', error);
        return throwError(error);
      })
    );
  }

  
  // Method to fetch electrical information by specialization and subspecialization IDs
  getElectricalBySpecialization(specialization_id: number): Observable<ElectricalApiResponse> {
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
getElectricianDetails(electricianDetailsId: number): Observable<ElectricalApiResponse> {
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
// Other methods and HTTP logic as you've already implemented

  // BehaviorSubject to hold the selected trader's data
  private selectedElectricalSource = new BehaviorSubject<ElectricalUserType | undefined>(undefined);
  selectedElectrical$ = this.selectedElectricalSource.asObservable();

  // Method to update the selected trader
  setSelectedElectrical(electrical: ElectricalUserType): void {
    this.selectedElectricalSource.next(electrical);
  }

  // Method to clear the selected trader
  clearSelectedElectrical(): void {
    this.selectedElectricalSource.next(undefined);
  }

}
