import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders, HttpParams } from '@angular/common/http';
import { Observable, throwError } from 'rxjs';
import { catchError, tap } from 'rxjs/operators';

@Injectable({
  providedIn: 'root'
})
export class SanitaryService {
  getSanitaryBySpecialization(specializationId: number) {
    throw new Error('Method not implemented.');
  }

  private sanitaryUrl = "https://4as64sgyv7.execute-api.us-east-1.amazonaws.com/devStage/getHotelSpecialization";
  private sanitaryDetailsUrl = "https://4as64sgyv7.execute-api.us-east-1.amazonaws.com/devStage/getHotelDetails";
  private sanitaryApiUrl = 'https://4as64sgyv7.execute-api.us-east-1.amazonaws.com/devStage/getHotelInfo';
  private headers = new HttpHeaders({
    'x-api-key': 'YmbDRF7YsF6DZzjBweDHS8UtBaFB2IEV2AqaUmYm'
  });

  constructor(private http: HttpClient) { }

  getSanitary(): Observable<any> {
    return this.http.get<any>(this.sanitaryUrl, { headers: this.headers }).pipe(
      tap((data: any) => {
        console.log('Sanitary specialization data:', data);
      }),
      catchError(error => {
        console.error('Error fetching sanitary specialization:', error);
        return throwError(error);
      })
    );
  }

  getSanitaryInfo(specializationId: number): Observable<any> {
    const params = new HttpParams().set('specialization_id', specializationId.toString());
    return this.http.get<any>(this.sanitaryApiUrl, { headers: this.headers, params }).pipe(
      tap((data: any) => {
        console.log('Sanitary info:', data);
      }),
      catchError(error => {
        console.error('Error fetching sanitary info:', error);
        return throwError(error);
      })
    );
  }

  getSanitaryDetails(sanitaryId: number): Observable<any> {
    const params = new HttpParams().set('id', sanitaryId.toString());
    return this.http.get<any>(this.sanitaryDetailsUrl, { headers: this.headers, params }).pipe(
      tap((data: any) => {
        console.log('Sanitary details:', data);
      }),
      catchError(error => {
        console.error('Error fetching sanitary details:', error);
        return throwError(error);
      })
    );
  }
}
