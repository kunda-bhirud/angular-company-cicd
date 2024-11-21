import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable, of, throwError } from 'rxjs';
import { catchError, tap } from 'rxjs/operators';
import { BehaviorSubject } from 'rxjs';

import { PaintUserType, PaintApiResponse } from '../paint-interface';

/**
 * Service to manage paint-related data, including fetching paint specializations, paint details, and user selection.
 */
@Injectable({
  providedIn: 'root'
})

export class PaintService {
  private paintUrl = "https://s5i1m616j0.execute-api.us-east-1.amazonaws.com/devStage/getPaintSpecialization";
  private headers = new HttpHeaders({
    'x-api-key': 'O0TpYAIuhI8Zp0w5SnG49ayXFnj6B1cqvA5VX3kd',
  });

  private paintInfoUrl = "https://93gx73sybe.execute-api.us-east-1.amazonaws.com/devStage/getPaintInfo?specialization_id=1";
  private paintInfokey = new HttpHeaders({
    'x-api-key': 'KvqqlGETKg6yo3Q3nqAeX2bEllhGyZRu9ydni8kc',
  });
  
  private paintDetailsUrl = "https://ayospvim4m.execute-api.us-east-1.amazonaws.com/devStage/getPaintDetails?id=1";
  private paintDetailskey = new HttpHeaders({
    'x-api-key': 'BRwKR6hC2H3KaobZhzSSH9slMUGDelTV7jClmKa9',
  });
  
 
  private paintCache: { [key: string]: PaintApiResponse } = {}; 

    private selectedPaintSource = new BehaviorSubject<PaintUserType | undefined>(undefined);
    selectedPaint$ = this.selectedPaintSource.asObservable();
  
  constructor(private http: HttpClient) {}
 
    /**
   * Fetches the list of paint specializations.
   * @returns Observable<PaintApiResponse> - The paint specializations data.
   */
  getPaint(): Observable<PaintApiResponse> {
    return this.http.get<PaintApiResponse>(this.paintUrl, { headers: this.headers }).pipe(
      tap((data: PaintApiResponse) => console.log('Paint data:', data)),
      catchError(error => {
        console.error('Error fetching paint:', error);
        return throwError(error);
      })
    );
  }

  /**
   * Fetches paint information based on the given specialization ID.
   * @param specialization_id - The ID of the specialization to fetch paint information for.
   * @returns Observable<PaintApiResponse> - The paint data for the given specialization.
   */
  getPaintBySpecialization(specialization_id: number): Observable<PaintApiResponse> {
 const url = `${this.paintInfoUrl}/${specialization_id}`; 
  return this.http.get<PaintApiResponse>(url, { headers: this.paintInfokey }).pipe(
    tap(data => {
      if (!data.body || data.body.length === 0) {
        console.log('No traders found for the given specialization.');
        
      } else {
        console.log('Traders by specialization:', data);
      }
    }),
    catchError(error => {
      console.error('Error fetching traders by specialization:', error);
      return throwError(error);
    })
  );
}
  
 
 /**
   * Fetches the details of a specific paint item using the provided ID.
   * @param paintDetailsId - The ID of the paint item to fetch details for.
   * @returns Observable<PaintApiResponse> - The paint details data.
   */
getPaintDetails(paintDetailsId: number): Observable<PaintApiResponse> {
   // Check if the data is already cached
  if (this.paintCache[paintDetailsId]) {
  return of(this.paintCache[paintDetailsId]);
}

// Use query parameter to fetch the paint details
const url = `${this.paintDetailsUrl}?id=${paintDetailsId}`; 
return this.http.get<PaintApiResponse>(url, { headers: this.paintDetailskey }).pipe(
  tap(data => {
    this.paintCache[paintDetailsId] = data;
  }),
  catchError(error => {
    console.error('Error fetching trader details:', error);
    return throwError(error);
  })
);
}



 /**
   * Sets the selected paint item.
   * @param paint - The paint item to set as selected.
   */
setSelectedPaint(paint: PaintUserType): void {
this.selectedPaintSource.next(paint);
}


clearSelectedTrader(): void {
this.selectedPaintSource.next(undefined);
}
}



