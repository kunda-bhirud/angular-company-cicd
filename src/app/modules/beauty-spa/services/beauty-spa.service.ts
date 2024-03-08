import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable, catchError, throwError } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class BeautySpaService {

  private url = "https://x5hi1m4jya.execute-api.us-east-1.amazonaws.com/devStage/getBeautySpaSpecialization";
  private headers = new HttpHeaders({
    'x-api-key': 'zSEATIbK6Q4tSQBuivES17VIXJOP4Vmd9mV6qB75',
  });

  constructor(private http: HttpClient) {}

  getbeautySpa(): Observable<any> {
    return this.http.get<any>(this.url, { headers: this.headers }).pipe(
      catchError(error => {
        
        console.error('Error fetching beautySpa:', error);
        return throwError(error);
      })
    );
  }
}

