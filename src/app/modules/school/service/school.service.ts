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

  private schoolInfoUrl = "https://4as64sgyv7.execute-api.us-east-1.amazonaws.com/devStage/getSchoolInfo?specialization_id=1";
  private schoolKey = new HttpHeaders({
    'x-api-key': 'YmbDRF7YsF6DZzjBweDHS8UtBaFB2IEV2AqaUmYm',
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
}
  


    

















  //  getMockSchoolCategories(): Observable<any[]> {
  //   const mockSchoolCategories = [
  //     { value: 'CBSE', viewValue: 'CBSE', logo: 'assets/th (1).jpeg' },
  //     { value: 'IB', viewValue: 'IB', logo: 'assets/th.jpeg' },
  //     { value: 'ICSE', viewValue: 'ICSE', logo: 'assets/Full-Form-of-ICSE.jpg' },
  //     { value: 'State Board', viewValue: 'State Board', logo: 'assets/1048947.png' },
  //     { value: 'IGCSE', viewValue: 'IGCSE', logo: 'assets/1048947.png' },
  //     { value: 'NIOS', viewValue: 'NIOS', logo: 'assets/1048947.png' },
  //     { value: 'ISC', viewValue: 'ISC', logo: 'assets/1048947.png' },
  //     { value: 'CAIE', viewValue: 'CAIE', logo: 'assets/1048947.png' }
  //   ];
  //   return of(mockSchoolCategories); 
  // }


