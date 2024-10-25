import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders, HttpParams } from '@angular/common/http';
import { BehaviorSubject, Observable, throwError } from 'rxjs';
import { catchError, tap } from 'rxjs/operators';

@Injectable({
  providedIn: 'root'
})
export class CharteredAccountantService {

  private charteredAccountantUrl = "https://4as64sgyv7.execute-api.us-east-1.amazonaws.com/devStage/getSchoolSpecialization";
  private charteredAccountantDetailsUrl = "https://4as64sgyv7.execute-api.us-east-1.amazonaws.com/devStage/getSchoolDetails";
  private charteredAccountantApiUrl = 'https://4as64sgyv7.execute-api.us-east-1.amazonaws.com/devStage/getSchoolInfo';
  private headers = new HttpHeaders({
    'x-api-key': 'YmbDRF7YsF6DZzjBweDHS8UtBaFB2IEV2AqaUmYm'
  });

  constructor(private http: HttpClient) { }

  getCharteredAccountant(): Observable<any> {
    return this.http.get<any>(this.charteredAccountantUrl, { headers: this.headers }).pipe(
      tap((data: any) => {
        console.log('Chartered accountant specialization data:', data);
      }),
      catchError(error => {
        console.error('Error fetching chartered accountant specialization:', error);
        return throwError(error);
      })
    );
  }

  getCharteredAccountantInfo(specializationId: number): Observable<any> {
    const params = new HttpParams().set('specialization_id', specializationId.toString());
    return this.http.get<any>(this.charteredAccountantApiUrl, { headers: this.headers, params }).pipe(
      tap((data: any) => {
        console.log('Chartered accountant info:', data);
      }),
      catchError(error => {
        console.error('Error fetching chartered accountant info:', error);
        return throwError(error);
      })
    );
  }

  getCharteredAccountantDetails(schoolId: number): Observable<any> {
    const params = new HttpParams().set('id', schoolId.toString());
    return this.http.get<any>(this.charteredAccountantDetailsUrl, { headers: this.headers, params }).pipe(
      tap((data: any) => {
        console.log('Chartered accountant details:', data);
      }),
      catchError(error => {
        console.error('Error fetching chartered accountant details:', error);
        return throwError(error);
      })
    );
  }

  // BehaviorSubject to hold the selected chartered accountant's data
  private selectedCharteredAccountantSource = new BehaviorSubject<any>(null);
  selectedCharteredAccountant$ = this.selectedCharteredAccountantSource.asObservable();

  // Method to update the selected chartered accountant
  setSelectedCharteredAccountant(school: any): void {
    this.selectedCharteredAccountantSource.next(school);
  }

  // Method to clear the selected chartered accountant
  clearSelectedCharteredAccountant(): void {
    this.selectedCharteredAccountantSource.next(null);
  }

}
