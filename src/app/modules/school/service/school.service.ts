import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders, HttpParams } from '@angular/common/http';
import { BehaviorSubject, Observable, throwError } from 'rxjs';
import { catchError, tap } from 'rxjs/operators';

import { UserType,ApiResponse } from '../school-interface';

/**
 * Service to handle interactions with the school API.
 * It provides methods for fetching school specialization, school details, and school info.
 */
@Injectable({
  providedIn: 'root'
})
export class SchoolService {

  
  private schoolUrl = "https://4as64sgyv7.execute-api.us-east-1.amazonaws.com/devStage/getSchoolSpecialization";
  private schoolDetailsUrl = "https://4as64sgyv7.execute-api.us-east-1.amazonaws.com/devStage/getSchoolDetails";
  private schoolApiUrl = 'https://4as64sgyv7.execute-api.us-east-1.amazonaws.com/devStage/getSchoolInfo';
  private headers = new HttpHeaders({
    'x-api-key': 'YmbDRF7YsF6DZzjBweDHS8UtBaFB2IEV2AqaUmYm'
  });

  constructor(private http: HttpClient) { }

   /**
   * Fetches school specialization data.
   * 
   * @returns {Observable<ApiResponse>} An observable containing the API response.
   */
  getSchool(): Observable<ApiResponse> {
    return this.http.get<any>(this.schoolUrl, { headers: this.headers }).pipe(
      tap((data: ApiResponse) => {
        console.log('School specialization data:', data);
      }),
      catchError(error => {
        console.error('Error fetching school specialization:', error);
        return throwError(error);
      })
    );
  }

    /**
   * Fetches school information based on the given specialization ID.
   * 
   * @param {number} specializationId The specialization ID to fetch the school info.
   * @returns {Observable<ApiResponse>} An observable containing the school info.
   */
  getSchoolInfo(specializationId: number): Observable<ApiResponse> {
    const params = new HttpParams().set('specialization_id', specializationId.toString());
    return this.http.get<ApiResponse>(this.schoolApiUrl, { headers: this.headers, params }).pipe(
      tap((data: ApiResponse) => {
        console.log('School info:', data);
      }),
      catchError(error => {
        console.error('Error fetching school info:', error);
        return throwError(error);
      })
    );
  }

  /**
   * Fetches school details based on the given school ID.
   * 
   * @param {number} schoolId The ID of the school to fetch the details.
   * @returns {Observable<ApiResponse>} An observable containing the school details.
   */
  getSchoolDetails(schoolId: number): Observable<ApiResponse> {
    const params = new HttpParams().set('id', schoolId.toString());
    return this.http.get<ApiResponse>(this.schoolDetailsUrl, { headers: this.headers, params }).pipe(
      tap((data: ApiResponse) => {
        console.log('School details:', data);
      }),
      catchError(error => {
        console.error('Error fetching school details:', error);
        return throwError(error);
      })
    );
  }
  /** BehaviorSubject to hold the selected school's data */
private selectedSchoolSource = new BehaviorSubject<UserType | undefined>(undefined);
selectedSchool$ = this.selectedSchoolSource.asObservable();

  /**
   * Updates the selected school data.
   * 
   * @param {UserType} school The school object to set as the selected school.
   */
setSelectedSchool(school: UserType): void {
    this.selectedSchoolSource.next(school);
}

 /**
   * Clears the selected school data.
   */
clearSelectedSchool(): void {
    this.selectedSchoolSource.next(undefined);
}

}
