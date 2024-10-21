import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable, of, throwError } from 'rxjs';
import { catchError, tap } from 'rxjs/operators';
import { BehaviorSubject } from 'rxjs';
@Injectable({
  providedIn: 'root'
})
export class plywoodService {
  
  private plywoodsUrl = "https://4as64sgyv7.execute-api.us-east-1.amazonaws.com/devStage/getPlywoodSpecialization";
  private headers = new HttpHeaders({
    'x-api-key': 'YmbDRF7YsF6DZzjBweDHS8UtBaFB2IEV2AqaUmYm',
  });

  private karpenterInfoUrl = "https://4as64sgyv7.execute-api.us-east-1.amazonaws.com/devStage/getPlywoodInfo?specialization_id=1&sub_specialization_id=5";
  private karpenterInfokey = new HttpHeaders({
    'x-api-key': 'YmbDRF7YsF6DZzjBweDHS8UtBaFB2IEV2AqaUmYm',
  });
  
  private plywoodDetailsUrl = "https://4as64sgyv7.execute-api.us-east-1.amazonaws.com/devStage/getPlywoodDetails?id=11";
  private plywoodDetailskey = new HttpHeaders({
    'x-api-key': 'YmbDRF7YsF6DZzjBweDHS8UtBaFB2IEV2AqaUmYm',
  });
  
  private karpenterCache: { [key: string]: any } = {}; // Cache for karpenter details
  
  constructor(private http: HttpClient) {}
 
  getPlywoods(): Observable<any> {
    return this.http.get<any>(this.plywoodsUrl, { headers: this.headers }).pipe(
      tap((data: any) => console.log('Karpenters data:', data)),
      catchError(error => {
        console.error('Error fetching karpenters:', error);
        return throwError(error);
      })
    );
  }

  // Method to fetch karpenter information by specialization and subspecialization IDs
  getPlywoodBySpecialization(specialization_id: number): Observable<any> {
    const url = `${this.karpenterInfoUrl}${specialization_id}`;
    return this.http.get<any>(url, { headers: this.karpenterInfokey }).pipe(
      tap(data => console.log('Karpenter by specialization:', data)), // Log the response
      catchError(error => {
        console.error('Error fetching karpenter by specialization:', error);
        return throwError(error);
      })
    );
  }
  
  // Method to fetch plywood details by ID
  getPlywoodDetails(plywoodDetailsId: number): Observable<any> {
    // Check if the details are already cached
    if (this.karpenterCache[plywoodDetailsId]) {
      return of(this.karpenterCache[plywoodDetailsId]);
    }

    // Form the URL with the plywoodDetailsId
    const url = `${this.plywoodDetailsUrl}?id=${plywoodDetailsId}`; // Use query parameter
    return this.http.get<any>(url, { headers: this.plywoodDetailskey }).pipe(
      tap(data => {
        this.karpenterCache[plywoodDetailsId] = data; // Cache the data
      }),
      catchError(error => {
        console.error('Error fetching plywood details:', error);
        return throwError(error);
      })
    );
  }
 // Other methods and HTTP logic as you've already implemented

// BehaviorSubject to hold the selected plywood's data
private selectedPlywoodSource = new BehaviorSubject<any>(null);
selectedPlywood$ = this.selectedPlywoodSource.asObservable();

// Method to update the selected plywood
setSelectedPlywood(plywood: any): void {
  this.selectedPlywoodSource.next(plywood);
}

// Method to clear the selected plywood
clearSelectedPlywood(): void {
  this.selectedPlywoodSource.next(null);
}

}
