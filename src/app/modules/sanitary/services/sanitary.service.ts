import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders, HttpParams } from '@angular/common/http';
import { Observable, throwError } from 'rxjs';
import { catchError, tap } from 'rxjs/operators';
import { BehaviorSubject } from 'rxjs';

import { UserType,ApiResponse } from '../sanitary-interface';

@Injectable({
  providedIn: 'root'
})
export class SanitaryService {

  // API endpoint URLs
  private homeSanitaryUrl = "https://l6wlnfrune.execute-api.us-east-1.amazonaws.com/devStage/getSanitarywareSpecialization";
  private listSanitaryDetailsUrl = "https://xf9p9k06b3.execute-api.us-east-1.amazonaws.com/devStage/getSanitarywareDetails?id=2";
  private sanitaryInfoUrl = "https://2yu4qi48ah.execute-api.us-east-1.amazonaws.com/devStage/getSanitarywareInfo?specialization_id=1&sub_specialization_id=7";
  
  // HTTP headers for different API calls
  private homeHeaders = new HttpHeaders({
    'x-api-key': 'Gf7xnOMPEZKsJRfPI1W4aiChSYL7s1s89QcVOf4d' // Header for home sanitary API
  });

  private listHeaders = new HttpHeaders({
    'x-api-key': 'rde5nBK8Rs3elhGbS1DIQ6flfRYVRnFi1G1CSLyu'// Header for listing sanitary details API
  });

  private detailsHeaders = new HttpHeaders({
    'x-api-key': 'qs8IoVasmvnk4VJObFa10ZCe6T8Lv36JVGMiH630'// Header for sanitary info API
  });

  constructor(private http: HttpClient) { }

    /**
   * Fetches sanitary specialization data from the API.
   * @returns {Observable<ApiResponse>} An observable containing the specialization data.
   */
  getSanitarySpecialization(): Observable<ApiResponse> {
    return this.http.get<ApiResponse>(this.homeSanitaryUrl, { headers: this.homeHeaders }).pipe(
      tap((data) => {
        console.log('Sanitary specialization data:', data);
      }),
      catchError(error => {
        console.error('Error fetching sanitary specialization:', error);
        return throwError(error);
      })
    );
  }

 /**
   * Fetches details of a specific sanitary ware item based on its ID.
   * @param sanitaryId {number} - The ID of the sanitary ware item.
   * @returns {Observable<ApiResponse>} An observable containing sanitary details.
   */
  getSanitaryDetails(sanitaryId: number): Observable<ApiResponse> {
    const params = new HttpParams().set('id', sanitaryId.toString());
    return this.http.get<ApiResponse>(this.listSanitaryDetailsUrl, { headers: this.listHeaders, params }).pipe(
      tap((data) => {
        console.log('Sanitary details:', data);
      }),
      catchError(error => {
        console.error('Error fetching sanitary details:', error);
        return throwError(error);
      })
    );
  }

   /**
   * Fetches detailed sanitary info based on specialization and sub-specialization IDs.
   * @param specializationId {number} - The specialization ID.
   * @param subSpecializationId {number} - The sub-specialization ID.
   * @returns {Observable<ApiResponse>} An observable containing detailed sanitary info.
   */
  getSanitaryInfo(specializationId: number, subSpecializationId: number): Observable<ApiResponse> {
    const params = new HttpParams()
      .set('specialization_id', specializationId.toString())
      .set('sub_specialization_id', subSpecializationId.toString());
    return this.http.get<ApiResponse>(this.sanitaryInfoUrl, { headers: this.detailsHeaders, params }).pipe(
      tap((data) => {
        console.log('Sanitary info:', data);
      }),
      catchError(error => {
        console.error('Error fetching sanitary info:', error);
        return throwError(error);
      })
    );
  }
   

  /* BehaviorSubject to hold the selected trader's data */
  private selectedSanitarySource = new BehaviorSubject<UserType | undefined>(undefined);
  selectedSanitary$ = this.selectedSanitarySource.asObservable();

/**
   * Updates the selected trader in the BehaviorSubject.
   * @param sanitary {UserType | undefined} - The selected sanitary object.
   */
  setSelectedSanitary(sanitary: UserType | undefined): void {
    this.selectedSanitarySource.next(sanitary);
  }

  /**
   * Clears the selected trader by setting it to undefined.
   */
  clearSelectedSanitary(): void {
    this.selectedSanitarySource.next(undefined);
  }
}
