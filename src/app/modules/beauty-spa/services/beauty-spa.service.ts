import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders, HttpErrorResponse } from '@angular/common/http';
import { Observable, throwError } from 'rxjs';
import { catchError, tap } from 'rxjs/operators';

@Injectable({
  providedIn: 'root'
})
export class BeautySpaService {

  private baseurl = "https://x5hi1m4jya.execute-api.us-east-1.amazonaws.com/devStage/getBeautySpaSpecialization";
  private headers = new HttpHeaders({
    'x-api-key': 'PyN8XQNOnN31y1fIPNjo3aWLfsKKiBUf1a5hnA0U',
  });

  private beautyspalisturl = "https://m4bpe99k56.execute-api.us-east-1.amazonaws.com/devStage/getBeautySpaInfo?specialization_id=1";
  private beautyspalistkey = new HttpHeaders({
    'x-api-key': 'J56Cib77rB9kfDgNO53ws86L3YISlocv2TtHQKck',
  });

  private beautyspadetailsurl = "https://c1pfhhq9yl.execute-api.us-east-1.amazonaws.com/devStage/getBeautySpaDetails?id=1";
  private beautyspadetailskey = new HttpHeaders({
    'x-api-key': 'DfoX1qXmiL8onJdG3N7LM2Cf8m5tVj3uaG9UkocT',
  });

  constructor(private http: HttpClient) {}

 
  getBeautyspaSpecialization(specializationId: number): Observable<any> {
    return this.http.get<any>(this.beautyspalisturl, { headers: this.beautyspalistkey }).pipe(
      catchError(error => {
        console.error('Error fetching beautyspa specialization:', error);
        return throwError(error);
      })
    );
  }

  getBeautyspaDetails(restaurantId:number): Observable<any> {
    return this.http.get<any>(this.beautyspadetailsurl, { headers: this.beautyspadetailskey }).pipe(
      catchError(error => {
        console.error('Error fetching beautyspa details:', error);
        return throwError(error);
      })
    );
  }

  getBeautySpaData(): Observable<any> {
    return this.http.get<any>(this.baseurl, { headers: this.headers }).pipe(
      tap((data: any) => {
        console.log('Beauty spa data:', data); // Logging data to console
      }),
      catchError(error => {
        console.error('Error fetching beautyspa data:', error);
        return throwError(error);
      })
    );
  }
}
// this.router.navigate(['/beauty-spa-list', specializationId]);