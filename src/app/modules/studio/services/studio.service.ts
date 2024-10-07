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

  private studioCache: { [key: string]: any } = {}; 

  constructor(private http: HttpClient) {}

  getStudioDetails(studioDetailsId: number): Observable<any> {
    // Check if the details are already cached
    if (this.studioCache[studioDetailsId]) {
      return of(this.studioCache[studioDetailsId]);
    }
  
    // Form the URL with the electricianDetailsId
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
