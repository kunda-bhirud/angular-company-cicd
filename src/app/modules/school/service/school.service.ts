import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable, of, throwError } from 'rxjs';
import { catchError, tap } from 'rxjs/operators';
@Injectable({
  providedIn: 'root'
})
export class SchoolService {
  private schoolsUrl = "https://jjpty5y8f3.execute-api.us-east-1.amazonaws.com/devStage/getSpecialization";
  private headers = new HttpHeaders({
    'x-api-key': 'xzHachJqBw1QfLqjanC8eGvAagry8vW8G2CHmCcd',
  });
  private schoolInfoUrl = "https://7an35j28de.execute-api.us-east-1.amazonaws.com/devStage/getHospitalInfo?Specialization_id=";
  private schoolKey = new HttpHeaders({
    'x-api-key': 'Qu26keZtFV5Denwn7olEu2seDjGwxHW623tBa1tW',
  });
  private schoolDetailsUrl = "https://z6ejcqi447.execute-api.us-east-1.amazonaws.com/devStage/getHospitalDetails?id=";
  private schoolDetailsKey = new HttpHeaders({
    'x-api-key': 'J84A8nxPTM7KDvLl5vHuwfKFfwBN7R11G7Nlt570',
  });
  private schoolDetailsCache: { [key: number]: any } = {};
  constructor(private http: HttpClient) { }
  getSchools(): Observable<any> {
    return this.http.get<any>(this.schoolsUrl, { headers: this.headers }).pipe(
      tap((data: any) => {
        console.log('Schools data:', data); 
      }),
      catchError(error => {
        console.error('Error fetching schools:', error);
        return throwError(error);
      })
    );
  }
  
  getSchoolsBySpecialization(specializationId: number): Observable<any> {
    const url = `${this.schoolInfoUrl}${specializationId}`;
    return this.http.get<any>(url, { headers: this.schoolKey }).pipe(
      tap(data => console.log('Schools by specialization:', data)), // Log the response
      catchError(error => {
        console.error('Error fetching schools by specialization:', error);
        return throwError(error);
      })
    );
  }
  
  getSchoolDetails(schoolDetailsId: number): Observable<any> {
    // Check if the details are already cached
    if (this.schoolDetailsCache[schoolDetailsId]) {
      return of(this.schoolDetailsCache[schoolDetailsId]);
    }
    // If not cached, make the HTTP request
    const url = `${this.schoolDetailsUrl}${schoolDetailsId}`;
    return this.http.get<any>(url, { headers: this.schoolDetailsKey }).pipe(
      tap(data => {
        this.schoolDetailsCache[schoolDetailsId] = data; // Cache the data
      }),
      catchError(error => {
        console.error('Error fetching school details:', error);
        return throwError(error);
      })
    );
  }
  
  // New method to get more schools for pagination
  getMoreSchools(startIndex: number, limit: number): Observable<any> {
    const url = `${this.schoolsUrl}?start=${startIndex}&limit=${limit}`;
    return this.http.get<any>(url, { headers: this.headers }).pipe(
      tap(data => console.log('More schools data:', data)),
      catchError(error => {
        console.error('Error fetching more schools:', error);
        return throwError(error);
      })
    );
  }
}