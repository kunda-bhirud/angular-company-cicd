import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders, HttpParams } from '@angular/common/http';
import { Observable, throwError } from 'rxjs';
import { catchError, tap } from 'rxjs/operators';
import { BehaviorSubject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class SanitaryService {

  // API endpoint URLs
  private homeSanitaryUrl = "https://l6wlnfrune.execute-api.us-east-1.amazonaws.com/devStage/getSanitarywareSpecialization";
  private listSanitaryDetailsUrl = "https://xf9p9k06b3.execute-api.us-east-1.amazonaws.com/devStage/getSanitarywareDetails?id=2";
  private sanitaryInfoUrl = "https://2yu4qi48ah.execute-api.us-east-1.amazonaws.com/devStage/getSanitarywareInfo?specialization_id=1&sub_specialization_id=7";
  
  // HTTP headers for different API calls
  private homeHeaders = new HttpHeaders({
    'x-api-key': 'Gf7xnOMPEZKsJRfPI1W4aiChSYL7s1s89QcVOf4d' // Header for home sanitary API
  });

  private listHeaders = new HttpHeaders({
    'x-api-key': 'rde5nBK8Rs3elhGbS1DIQ6flfRYVRnFi1G1CSLyu'// Header for listing sanitary details API
  });

  private detailsHeaders = new HttpHeaders({
    'x-api-key': 'qs8IoVasmvnk4VJObFa10ZCe6T8Lv36JVGMiH630'// Header for sanitary info API
  });

  constructor(private http: HttpClient) { }

  //Fetches the sanitary specialization data from the API.
  getSanitarySpecialization(): Observable<any> {
    return this.http.get<any>(this.homeSanitaryUrl, { headers: this.homeHeaders }).pipe(
      tap((data: any) => {
        console.log('Sanitary specialization data:', data);
      }),
      catchError(error => {
        console.error('Error fetching sanitary specialization:', error);
        return throwError(error);
      })
    );
  }

  //Fetches the details of a specific sanitary ware item based on its ID.
  getSanitaryDetails(sanitaryId: number): Observable<any> {
    const params = new HttpParams().set('id', sanitaryId.toString());
    return this.http.get<any>(this.listSanitaryDetailsUrl, { headers: this.listHeaders, params }).pipe(
      tap((data: any) => {
        console.log('Sanitary details:', data);
      }),
      catchError(error => {
        console.error('Error fetching sanitary details:', error);
        return throwError(error);
      })
    );
  }

  // Fetches detailed sanitary info based on specialization and sub-specialization IDs.
  getSanitaryInfo(specializationId: number, subSpecializationId: number): Observable<any> {
    const params = new HttpParams()
      .set('specialization_id', specializationId.toString())
      .set('sub_specialization_id', subSpecializationId.toString());
    return this.http.get<any>(this.sanitaryInfoUrl, { headers: this.detailsHeaders, params }).pipe(
      tap((data: any) => {
        console.log('Sanitary info:', data);
      }),
      catchError(error => {
        console.error('Error fetching sanitary info:', error);
        return throwError(error);
      })
    );
  }
   

  // BehaviorSubject to hold the selected trader's data
  private selectedSanitarySource = new BehaviorSubject<any>(null);
  selectedSanitary$ = this.selectedSanitarySource.asObservable();

  // Method to update the selected trader
  setSelectedSanitary(sanitary: any): void {
    this.selectedSanitarySource.next(sanitary);
  }

  // Method to clear the selected trader
  clearSelectedSanitary(): void {
    this.selectedSanitarySource.next(null);
  }
}
