import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders, HttpParams } from '@angular/common/http';
import { Observable, throwError } from 'rxjs';
import { catchError, tap } from 'rxjs/operators';

@Injectable({
  providedIn: 'root'
})
export class SanitaryService {

  private homeSanitaryUrl = "https://l6wlnfrune.execute-api.us-east-1.amazonaws.com/devStage/getSanitarywareSpecialization";
  private listSanitaryDetailsUrl = "https://xf9p9k06b3.execute-api.us-east-1.amazonaws.com/devStage/getSanitarywareDetails?id=2";
  private sanitaryInfoUrl = "https://2yu4qi48ah.execute-api.us-east-1.amazonaws.com/devStage/getSanitarywareInfo?specialization_id=1&sub_specialization_id=7";
  
  private homeHeaders = new HttpHeaders({
    'x-api-key': 'Gf7xnOMPEZKsJRfPI1W4aiChSYL7s1s89QcVOf4d'
  });

  private listHeaders = new HttpHeaders({
    'x-api-key': 'rde5nBK8Rs3elhGbS1DIQ6flfRYVRnFi1G1CSLyu'
  });

  private detailsHeaders = new HttpHeaders({
    'x-api-key': 'qs8IoVasmvnk4VJObFa10ZCe6T8Lv36JVGMiH630'
  });

  constructor(private http: HttpClient) { }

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
}
