import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable, of, throwError } from 'rxjs';
import { catchError, tap } from 'rxjs/operators';
@Injectable({
  providedIn: 'root'
})
export class StudioService {

  private studioDetailsUrl = "https://4as64sgyv7.execute-api.us-east-1.amazonaws.com/devStage/getStudioDetails";
  private studioDetailskey = new HttpHeaders({
    'x-api-key': 'YmbDRF7YsF6DZzjBweDHS8UtBaFB2IEV2AqaUmYm',
  });
  
    // Studio  API URLs
    private studioUrl = "https://4as64sgyv7.execute-api.us-east-1.amazonaws.com/devStage/getStudioSpecialization";
    private headers = new HttpHeaders({
      'x-api-key': 'YmbDRF7YsF6DZzjBweDHS8UtBaFB2IEV2AqaUmYm',
    });
  
    //  studio Info  data API URLs
     private studioInfoUrl = "https://4as64sgyv7.execute-api.us-east-1.amazonaws.com/devStage/getStudioInfo?specialization_id=1";
     private studioKey = new HttpHeaders({
      'x-api-key': 'YmbDRF7YsF6DZzjBweDHS8UtBaFB2IEV2AqaUmYm',
    });
  
    private studioDetailsCache: { [key: number]: any } = {};
    private studioCache : { [key: number]: any } = {};
    constructor(private http: HttpClient) { }
  
    // Fetch the list of studios on Studio home page 
    getStudio(): Observable<any> {
      return this.http.get<any>(this.studioUrl, { headers: this.headers }).pipe(
        tap((data: any) => {
          console.log('Studio data:', data);
        }),
        catchError(error => {
          console.error('Error fetching studios:', error);
          return throwError(error);
        })
      );
    }
    
   // fetch the Info Screen Data
   getStudioBySpecialization(specializationId: number): Observable<any> {
    const url = `${this.studioInfoUrl}&specialization_id=${specializationId}`;
    return this.http.get<any>(url, { headers: this.studioKey }).pipe(
      tap(data => console.log('Studio by specialization:', data)),
      catchError(error => {
        console.error('Error fetching studio by specialization:', error);
        return throwError(error);
      })
    );
  }
   

  getStudioDetails(studioDetailsId: number): Observable<any> {
    if (this.studioCache[studioDetailsId]) {
      return of(this.studioCache[studioDetailsId]);
    }

    const url = `${this.studioDetailsUrl}?id=${studioDetailsId}`; // Use query parameter
    return this.http.get<any>(url, { headers: this.studioDetailskey }).pipe(
      tap(data => {
        this.studioCache[studioDetailsId] = data; // Cache the data
      }),
      catchError(error => {
        console.error('Error fetching studio details:', error);
        return throwError(error);
      })
    );
  }
}