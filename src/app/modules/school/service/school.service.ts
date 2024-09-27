import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable, of, throwError } from 'rxjs';
import { catchError, tap } from 'rxjs/operators';

@Injectable({
  providedIn: 'root'
})
export class SchoolService {
   
  private SchoolUrl = "https://4as64sgyv7.execute-api.us-east-1.amazonaws.com/devStage/getSchoolSpecialization";
  private headers = new HttpHeaders({
    'x-api-key': 'YmbDRF7YsF6DZzjBweDHS8UtBaFB2IEV2AqaUmYm',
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
  getSchool(): Observable<any> {
    return this.http.get<any>(this.SchoolUrl, { headers: this.headers }).pipe(
      tap((data: any) => {
        console.log('School data:', data); 
      }),
      catchError(error => {
        console.error('Error fetching school:', error);
        return throwError(error);
      })
    );
  }
  getSchoolBySpecialization(specializationId: number): Observable<any> {
    const url = `${this.schoolInfoUrl}${specializationId}`;
    return this.http.get<any>(url, { headers: this.schoolKey }).pipe(
      tap(data => console.log('School by specialization:', data)), 
      catchError(error => {
        console.error('Error fetching school by specialization:', error);
        return throwError(error);
      })
    );
  }
  
  getSchoolDetails(schoolId: number): Observable<any> {

    if (this.schoolDetailsCache[schoolId]) {
      return of(this.schoolDetailsCache[schoolId]);
    }

    const url = `${this.schoolDetailsUrl}${schoolId}`;
    return this.http.get<any>(url, { headers: this.schoolDetailsKey }).pipe(
      tap(data => {
        this.schoolDetailsCache[schoolId] = data; 
      }),
      catchError(error => {
        console.error('Error fetching school details:', error);
        return throwError(error);
      })
    );
  }

    // New method to get more schools for pagination
    getMoreSchool(startIndex: number, limit: number): Observable<any> {
      const url = `${this.SchoolUrl}?start=${startIndex}&limit=${limit}`;
      return this.http.get<any>(url, { headers: this.headers }).pipe(
        tap(data => console.log('More school data:', data)),
        catchError(error => {
          console.error('Error fetching more school:', error);
          return throwError(error);
        })
      );
    }


  // private schoolDetailsCache: { [key: number]: any } = {};

 
    }

  


    




















