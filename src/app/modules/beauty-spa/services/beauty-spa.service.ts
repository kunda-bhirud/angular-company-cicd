import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { of, throwError } from 'rxjs';
import { catchError, tap } from 'rxjs/operators';
import { BehaviorSubject, Observable } from 'rxjs';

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

  private beautyspaCache: { [key: string]: any } = {}; // Cache for electrical detail
  
  constructor(private http: HttpClient) {}
  
  getBeautySpaData(categoryId: number): Observable<any> {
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
 
  getBeautyspaSpecialization(specializationId: number): Observable<any> {
    const url = `${this.beautyspalisturl}/${specializationId}`; 
    return this.http.get<any>(url, { headers: this.beautyspalistkey }).pipe(
      tap(data => {
        if (!data || data.length === 0) {
          console.log('No beautyspa found for the given specialization.');
          
        } else {
          console.log('beautyspa by specialization:', data);
        }
      }),
      catchError(error => {
        console.error('Error fetching  by specialization:', error);
        return throwError(error);
      })
    );
  }





  getBeautyspaDetails(parlourId: number): Observable<any>{
    if (this.beautyspaCache[parlourId]) {
    return of(this.beautyspaCache[parlourId]);
    }

    const url = `${this.beautyspadetailsurl}?id=${parlourId}`; // Use query parameter
return this.http.get<any>(url, { headers: this.beautyspadetailskey }).pipe(
  tap(data => {
    this.beautyspaCache[parlourId] = data; // Cache the data
  }),


      catchError(error => {
        console.error('Error fetching beautyspa details:', error);
        return throwError(error);
      })
    );
  }
  private selectedBeautyspaSubject = new BehaviorSubject<any>(null);
  selectedBeautyspa$: Observable<any> = this.selectedBeautyspaSubject.asObservable();


setSelectedBeautyspa( parlour: any): void {
this.selectedBeautyspaSubject.next(parlour);
}


clearSelectedBeautyspa(): void {
this.selectedBeautyspaSubject.next(null);
}
}


// this.router.navigate(['/beauty-spa-list', specializationId]);