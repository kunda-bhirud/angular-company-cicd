import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable, of, throwError } from 'rxjs';
import { catchError, tap } from 'rxjs/operators';

@Injectable({
  providedIn: 'root'
})
export class StainlessSteelService {
  // URLs for the stainless steel endpoints
  private stainlessSteelUrl = "https://lji2vdg8e9.execute-api.us-east-1.amazonaws.com/devStage/getStainlessSteelSpecialization";
  private headers = new HttpHeaders({
    'x-api-key': 'WBesb1Hvuc75P7XjdwLbp14N7gHcJq1A7tA9Cfs7',
  });

  private stainlessSteelInfoUrl = "https://vbrwhsq95i.execute-api.us-east-1.amazonaws.com/devStage/getStainlessSteelInfo?specialization_id=";
  private stainlessSteelInfokey = new HttpHeaders({
    'x-api-key': 'BycqzNlCO5a8INGrzTQLY9q8r3uCE9uu9oiB60Jz',
  });

  private stainlessSteelDetailsUrl = "https://qlrthbfr6f.execute-api.us-east-1.amazonaws.com/devStage/getStainlessSteelDetails?id=";
  private stainlessSteelDetailskey = new HttpHeaders({
    'x-api-key': '2mo7kEgXzJ4IPgYVvUEzf2RXhYfUAuGh5DPOeEXc',
  });

  private stainlessSteelCache: { [key: string]: any } = {}; // Cache for stainless steel details
  selectedSteelSource: BehaviorSubject<any>;
  selectedSteel$: Observable<any>;

  constructor(private http: HttpClient) {
    this.selectedSteelSource = new BehaviorSubject<any>(null);
    this.selectedSteel$ = this.selectedSteelSource.asObservable();
  }

  // Method to get the list of stainless steel services
  getStainlessSteels(): Observable<any> {
    return this.http.get<any>(this.stainlessSteelUrl, { headers: this.headers }).pipe(
      tap((data: any) => console.log('Stainless steel data:', data)), // Log data
      catchError(error => {
        console.error('Error fetching stainless steel services:', error); // Log error
        return throwError(error); // Return an error observable
      })
    );
  }

  // Method to fetch stainless steel information by specialization ID
  getStainlessSteelBySpecialization(specialization_id: number): Observable<any> {
    const url = `${this.stainlessSteelInfoUrl}${specialization_id}`; // Form the URL with specialization ID
    return this.http.get<any>(url, { headers: this.stainlessSteelInfokey }).pipe(
      tap((data: any) => console.log('Stainless steel info:', data)), // Log data
      catchError(error => {
        console.error('Error fetching stainless steel information:', error); // Log error
        return throwError(error); // Return an error observable
      })
    );
  }

  // Method to fetch stainless steel details by ID
  getStainlessSteelDetails(id: number): Observable<any> {
    const url = `${this.stainlessSteelDetailsUrl}${id}`; // Form the URL with ID
    return this.http.get<any>(url, { headers: this.stainlessSteelDetailskey }).pipe(
      tap((data: any) => console.log('Stainless steel details:', data)), // Log data
      catchError(error => {
        console.error('Error fetching stainless steel details:', error); // Log error
        return throwError(error); // Return an error observable
      })
    );
  }

  // // Method to cache stainless steel details
  // cacheStainlessSteelDetails(id: number, details: any): void {
  //   this.stainlessSteelCache[id] = details;
  // }

  // Retrieve cached stainless steel details
  // getCachedStainlessSteelDetails(id: number): any {
  //   return this.stainlessSteelCache[id] || null;
  // }
 
  // BehaviorSubject to hold the selected trader's data 
  private selectedStainlessSteelSource = new BehaviorSubject<any>(null); 
  selectedStainlessSteel$ = this.selectedStainlessSteelSource.asObservable(); // Method to update the selected trader 

  setSelectedStainlessSteel(stainlessSteel: any): void 
  { this.selectedStainlessSteelSource.next(stainlessSteel);
   } 
   
   // Method to clear the selected trader
 clearSelectedStainlessSteel(): void 
 { 
  this.selectedStainlessSteelSource.next(null);
 } 

}
