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

  private salonslisturl = "https://ic5j5bpk02.execute-api.us-east-1.amazonaws.com/devStage/getSalonsInfo?specialization_id=1";
  private salonslistkey = new HttpHeaders({
    'x-api-key': 'iQt2ef1Q3s5824zcQCY3222l9qrulRm48oGpDXKf',
  });

  private salondetailsurl = "https://4om5jju7w2.execute-api.us-east-1.amazonaws.com/devStage/getSalonsDetails?id=1";
  private salondetailskay = new HttpHeaders({
    'x-api-key': '1fh2282JR01RcrR2dDeuO7G5QLpxqevYK0Ziake3',
  });

  constructor(private http: HttpClient) {}

  getSalonSpecialization(specializationId: number): Observable<any> {
    return this.http.get<any>(this.salonslisturl, { headers: this.salonslistkey }).pipe(
      catchError(error => {
        console.error('Error fetching restaurant specialization:', error);
        return throwError(error);
      })
    );
  }

  getSalonDetails(Id:number): Observable<any> {
    return this.http.get<any>(this.salondetailsurl, { headers: this.salondetailskay }).pipe(
      catchError(error => {
        console.error('Error fetching restaurant details:', error);
        return throwError(error);
      })
    );
  }
  getSalon(): Observable<any> {
    return this.http.get<any>(this.url, { headers: this.headers }).pipe(
      catchError(error => {
        
        console.error('Error fetching salon:', error);
        return throwError(error);
      })
    );
  }
}
  