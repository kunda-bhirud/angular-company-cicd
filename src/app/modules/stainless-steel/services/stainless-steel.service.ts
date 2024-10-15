import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable, of, throwError } from 'rxjs';
import { catchError, tap } from 'rxjs/operators';

@Injectable({
  providedIn: 'root'
})
export class StainlessSteelService {
  
  // URLs for the stainless steel endpoints
  private stainlessSteelUrl = "https://4as64sgyv7.execute-api.us-east-1.amazonaws.com/devStage/getPlywoodSpecialization"; 
  private headers = new HttpHeaders({
    'x-api-key': 'YmbDRF7YsF6DZzjBweDHS8UtBaFB2IEV2AqaUmYm', 
  });

  private stainlessSteelInfoUrl = "https://4as64sgyv7.execute-api.us-east-1.amazonaws.com/devStage/getPlywoodInfo?specialization_id=1&sub_specialization_id=5"; 
  private stainlessSteelInfokey = new HttpHeaders({
    'x-api-key': 'YmbDRF7YsF6DZzjBweDHS8UtBaFB2IEV2AqaUmYm', 
  });
  
  private stainlessSteelDetailsUrl = "https://api.example.com/getStainlessSteelDetails?id=11"; 
  private stainlessSteelDetailskey = new HttpHeaders({
    'x-api-key': 'YmbDRF7YsF6DZzjBweDHS8UtBaFB2IEV2AqaUmYm', 
  });
  
  private stainlessSteelCache: { [key: string]: any } = {}; // Cache for stainless steel details
  
  constructor(private http: HttpClient) {}
 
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
    const url = `${this.stainlessSteelInfoUrl}${specialization_id}`; // Form the URL
    return this.http.get<any>(url, { headers: this.stainlessSteelInfokey }).pipe(
      tap(data => console.log('Stainless steel by specialization:', data)), // Log the response
      catchError(error => {
        console.error('Error fetching stainless steel by specialization:', error); // Log error
        return throwError(error); // Return an error observable
      })
    );
  }
  
  // Method to fetch stainless steel details by ID
  getStainlessSteelDetails(stainlessSteelDetailsId: number): Observable<any> {
    // Check if the details are already cached
    if (this.stainlessSteelCache[stainlessSteelDetailsId]) {
      return of(this.stainlessSteelCache[stainlessSteelDetailsId]); // Return cached data if available
    }

    // Form the URL with the stainlessSteelDetailsId
    const url = `${this.stainlessSteelDetailsUrl}?id=${stainlessSteelDetailsId}`; // Use query parameter
    return this.http.get<any>(url, { headers: this.stainlessSteelDetailskey }).pipe(
      tap(data => {
        this.stainlessSteelCache[stainlessSteelDetailsId] = data; // Cache the data
      }),
      catchError(error => {
        console.error('Error fetching stainless steel details:', error); // Log error
        return throwError(error); // Return an error observable
      })
    );
  }
}
