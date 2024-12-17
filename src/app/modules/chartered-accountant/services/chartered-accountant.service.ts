import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders, HttpParams } from '@angular/common/http';
import { BehaviorSubject, Observable, throwError } from 'rxjs';
import { catchError, tap } from 'rxjs/operators';

import { UserType,ApiResponse } from '../ca-interface';

/**
 * Service to handle interactions with the chartered accountant API.
 * It provides methods for fetching chartered accountant specialization, details, and info.
 */
@Injectable({
  providedIn: 'root'
})
export class CharteredAccountantService {
  getChartedAccountantInfo(specializationId: number) {
    throw new Error('Method not implemented.');
  }

  private charteredAccountantUrl = "https://4as64sgyv7.execute-api.us-east-1.amazonaws.com/devStage/getCharteredAccountantsSpecialization";
  private charteredAccountantDetailsUrl = "https://4as64sgyv7.execute-api.us-east-1.amazonaws.com/devStage/getCharteredAccountantsDetails?id=1";
  private charteredAccountantApiUrl = 'https://4as64sgyv7.execute-api.us-east-1.amazonaws.com/devStage/getCharteredAccountantsInfo?specialization_id=2';
  private headers = new HttpHeaders({
    'x-api-key': 'YmbDRF7YsF6DZzjBweDHS8UtBaFB2IEV2AqaUmYm'
  });

  constructor(private http: HttpClient) { }

   /**
   * Fetches chartered accountant specialization data.
   * 
   * @returns {Observable<ApiResponse>} An observable containing the API response.
   */
  getCharteredAccountant(): Observable<ApiResponse> {
    return this.http.get<any>(this.charteredAccountantUrl, { headers: this.headers }).pipe(
      tap((data: ApiResponse) => {
        console.log('Chartered accountant specialization data:', data);
      }),
      catchError(error => {
        console.error('Error fetching chartered accountant specialization:', error);
        return throwError(error);
      })
    );
  }

  /**
   * Fetches chartered accountant information based on the given specialization ID.
   * 
   * @param {number} specializationId The specialization ID to fetch the chartered accountant info.
   * @returns {Observable<ApiResponse>} An observable containing the chartered accountant info.
   */
  getCharteredAccountantInfo(specializationId: number): Observable<ApiResponse> {
    const params = new HttpParams().set('specialization_id', specializationId.toString());
    return this.http.get<ApiResponse>(this.charteredAccountantApiUrl, { headers: this.headers, params }).pipe(
      tap((data: ApiResponse) => {
        console.log('Chartered accountant info:', data);
      }),
      catchError(error => {
        console.error('Error fetching chartered accountant info:', error);
        return throwError(error);
      })
    );
  }

  /**
   * Fetches chartered accountant details based on the given chartered accountant ID.
   * 
   * @param {number} charteredAccountantId The ID of the chartered accountant to fetch the details.
   * @returns {Observable<ApiResponse>} An observable containing the chartered accountant details.
   */
  getCharteredAccountantDetails(charteredAccountantId: number): Observable<ApiResponse> {
    const params = new HttpParams().set('id', charteredAccountantId.toString());
    return this.http.get<ApiResponse>(this.charteredAccountantDetailsUrl, { headers: this.headers, params }).pipe(
      tap((data: ApiResponse) => {
        console.log('Chartered accountant details:', data);
      }),
      catchError(error => {
        console.error('Error fetching chartered accountant details:', error);
        return throwError(error);
      })
    );
  }

  /** BehaviorSubject to hold the selected chartered accountant's data */
  private selectedCharteredAccountantSource = new BehaviorSubject<UserType | undefined>(undefined);
  selectedCharteredAccountant$ = this.selectedCharteredAccountantSource.asObservable();

  /**
   * Updates the selected chartered accountant data.
   * 
   * @param {UserType} charteredAccountant The chartered accountant object to set as the selected chartered accountant.
   */
  setSelectedCharteredAccountant(charteredAccountant: UserType) {
    this.selectedCharteredAccountantSource.next(charteredAccountant);
  }

  /**
   * Clears the selected chartered accountant data.
   */
  clearSelectedCharteredAccountant() {
    this.selectedCharteredAccountantSource.next(undefined);
  }

}
