import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders, HttpParams } from '@angular/common/http';
import { BehaviorSubject, Observable, throwError } from 'rxjs';
import { catchError, tap } from 'rxjs/operators';

import { UserType,ApiResponse } from '../../doctor/doctor-interface';

/**
 * Service to handle interactions with the wedding API.
 * It provides methods for fetching wedding specialization, wedding details, and wedding info.
 */
@Injectable({
  providedIn: 'root'
})
export class WeddingService {

  private weddingUrl = "https://4as64sgyv7.execute-api.us-east-1.amazonaws.com/devStage/getWeddingSpecialization";
  private weddingDetailsUrl = "https://4as64sgyv7.execute-api.us-east-1.amazonaws.com/devStage/getWeddingDetails";
  private weddingApiUrl = 'https://4as64sgyv7.execute-api.us-east-1.amazonaws.com/devStage/getWeddingInfo';
  private headers = new HttpHeaders({
    'x-api-key': 'YmbDRF7YsF6DZzjBweDHS8UtBaFB2IEV2AqaUmYm'
  });

  constructor(private http: HttpClient) { }

  /**
   * Fetches wedding specialization data.
   * 
   * @returns {Observable<ApiResponse>} An observable containing the API response.
   */
  getWedding(): Observable<ApiResponse> {
    return this.http.get<any>(this.weddingUrl, { headers: this.headers }).pipe(
      tap((data: ApiResponse) => {
        console.log('Wedding specialization data:', data);
      }),
      catchError(error => {
        console.error('Error fetching wedding specialization:', error);
        return throwError(error);
      })
    );
  }

  /**
   * Fetches wedding information based on the given specialization ID.
   * 
   * @param {number} specializationId The specialization ID to fetch the wedding info.
   * @returns {Observable<ApiResponse>} An observable containing the wedding info.
   */
  getWeddingInfo(specializationId: number): Observable<ApiResponse> {
    const params = new HttpParams().set('specialization_id', specializationId.toString());
    return this.http.get<ApiResponse>(this.weddingApiUrl, { headers: this.headers, params }).pipe(
      tap((data: ApiResponse) => {
        console.log('Wedding info:', data);
      }),
      catchError(error => {
        console.error('Error fetching wedding info:', error);
        return throwError(error);
      })
    );
  }

  /**
   * Fetches wedding details based on the given wedding ID.
   * 
   * @param {number} weddingId The ID of the wedding to fetch the details.
   * @returns {Observable<ApiResponse>} An observable containing the wedding details.
   */
  getWeddingDetails(weddingId: number): Observable<ApiResponse> {
    const params = new HttpParams().set('id', weddingId.toString());
    return this.http.get<ApiResponse>(this.weddingDetailsUrl, { headers: this.headers, params }).pipe(
      tap((data: ApiResponse) => {
        console.log('Wedding details:', data);
      }),
      catchError(error => {
        console.error('Error fetching wedding details:', error);
        return throwError(error);
      })
    );
  }

  /** BehaviorSubject to hold the selected wedding's data */
  private selectedWeddingSource = new BehaviorSubject<UserType | undefined>(undefined);
  selectedWedding$ = this.selectedWeddingSource.asObservable();

  /**
   * Updates the selected wedding data.
   * 
   * @param {UserType} wedding The wedding object to set as the selected wedding.
   */
  setSelectedWedding(wedding: UserType): void {
    this.selectedWeddingSource.next(wedding);
  }

  /**
   * Clears the selected wedding data.
   */
  clearSelectedWedding(): void {
    this.selectedWeddingSource.next(undefined);
  }

}
