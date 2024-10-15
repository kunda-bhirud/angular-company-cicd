import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable, of, throwError } from 'rxjs';
import { catchError, tap } from 'rxjs/operators';

@Injectable({
  providedIn: 'root'
})
export class TradersService {

  private tradersUrl = "https://4as64sgyv7.execute-api.us-east-1.amazonaws.com/devStage/getElectricalsSpecialization";
  private headers = new HttpHeaders({
    'x-api-key': 'YmbDRF7YsF6DZzjBweDHS8UtBaFB2IEV2AqaUmYm',
  });

  private traderInfoUrl = "https://4as64sgyv7.execute-api.us-east-1.amazonaws.com/devStage/getElectricalsInfo?specialization_id=1&sub_specialization_id=5";
  private traderInfokey = new HttpHeaders({
    'x-api-key': 'YmbDRF7YsF6DZzjBweDHS8UtBaFB2IEV2AqaUmYm',
  });
  
  private traderDetailsUrl = "https://4as64sgyv7.execute-api.us-east-1.amazonaws.com/devStage/getPlywoodDetails?id=11";
  private traderDetailskey = new HttpHeaders({
    'x-api-key': 'YmbDRF7YsF6DZzjBweDHS8UtBaFB2IEV2AqaUmYm',
  });

  private tradersCache: { [key: string]: any } = {}; // Cache for traders details
  
  constructor(private http: HttpClient) {}

  getTraders(): Observable<any> {
    return this.http.get<any>(this.tradersUrl, { headers: this.headers }).pipe(
      tap((data: any) => console.log('Traders data:', data)),
      catchError(error => {
        console.error('Error fetching traders:', error);
        return throwError(error);
      })
    );
  }

  // Method to fetch trader information by specialization and subspecialization IDs
  getTradersBySpecialization(specialization_id: number): Observable<any> {
    const url = `${this.traderInfoUrl}${specialization_id}`;
    return this.http.get<any>(url, { headers: this.traderInfokey }).pipe(
      tap(data => console.log('Traders by specialization:', data)), // Log the response
      catchError(error => {
        console.error('Error fetching traders by specialization:', error);
        return throwError(error);
      })
    );
  }

  // Method to fetch trader details by ID
  getTraderDetails(traderDetailsId: number): Observable<any> {
    // Check if the details are already cached
    if (this.tradersCache[traderDetailsId]) {
      return of(this.tradersCache[traderDetailsId]);
    }

    // Form the URL with the traderDetailsId
    const url = `${this.traderDetailsUrl}?id=${traderDetailsId}`; // Use query parameter
    return this.http.get<any>(url, { headers: this.traderDetailskey }).pipe(
      tap(data => {
        this.tradersCache[traderDetailsId] = data; // Cache the data
      }),
      catchError(error => {
        console.error('Error fetching trader details:', error);
        return throwError(error);
      })
    );
  }

}
