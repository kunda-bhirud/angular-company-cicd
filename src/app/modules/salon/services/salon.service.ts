import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable, catchError, throwError } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class SalonService {

  private url = "https://soc5199mzd.execute-api.us-east-1.amazonaws.com/devStage/getSalonsSpecialization";
  private headers = new HttpHeaders({
    'x-api-key': 'EW7sW8quDT8anbQtiqtsr1ntG1Yb1OfK8gnRBkEn',
  });

  constructor(private http: HttpClient) {}

  getSalon(): Observable<any> {
    return this.http.get<any>(this.url, { headers: this.headers }).pipe(
      catchError(error => {
        
        console.error('Error fetching salon:', error);
        return throwError(error);
      })
    );
  }
}
  