import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders, HttpParams } from '@angular/common/http';
import { BehaviorSubject, Observable, throwError } from 'rxjs';
import { catchError, tap } from 'rxjs/operators';

import { UserType,ApiResponse } from '../school-interface';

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
  // BehaviorSubject to hold the selected school's data
private selectedSchoolSource = new BehaviorSubject<UserType | undefined>(undefined);
selectedSchool$ = this.selectedSchoolSource.asObservable();

// Method to update the selected school
setSelectedSchool(school: UserType): void {
    this.selectedSchoolSource.next(school);
}

// Method to clear the selected school
clearSelectedSchool(): void {
    this.selectedSchoolSource.next(undefined);
}

}
