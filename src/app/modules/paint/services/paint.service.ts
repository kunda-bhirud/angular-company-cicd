import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable, of, throwError } from 'rxjs';
import { catchError, tap } from 'rxjs/operators';
import { BehaviorSubject } from 'rxjs';


@Injectable({
  providedIn: 'root'
})
export class PaintService {

    
  private paintUrl = "https://s5i1m616j0.execute-api.us-east-1.amazonaws.com/devStage/getPaintSpecialization";
  private headers = new HttpHeaders({
    'x-api-key': 'O0TpYAIuhI8Zp0w5SnG49ayXFnj6B1cqvA5VX3kd',
  });

  private paintInfoUrl = "https://93gx73sybe.execute-api.us-east-1.amazonaws.com/devStage/getPaintInfo?specialization_id=1";
  private paintInfokey = new HttpHeaders({
    'x-api-key': 'KvqqlGETKg6yo3Q3nqAeX2bEllhGyZRu9ydni8kc',
  });
  
  private paintDetailsUrl = "https://ayospvim4m.execute-api.us-east-1.amazonaws.com/devStage/getPaintDetails?id=1";
  private paintDetailskey = new HttpHeaders({
    'x-api-key': 'BRwKR6hC2H3KaobZhzSSH9slMUGDelTV7jClmKa9',
  });
  
 
  private paintCache: { [key: string]: any } = {}; // Cache for electrical details
  selectedPanint$: any;
  
  constructor(private http: HttpClient) {}
 
  getPaint(): Observable<any> {
    return this.http.get<any>(this.paintUrl, { headers: this.headers }).pipe(
      tap((data: any) => console.log('Paint data:', data)),
      catchError(error => {
        console.error('Error fetching paint:', error);
        return throwError(error);
      })
    );
  }


  getPaintBySpecialization(specialization_id: number): Observable<any> {
 const url = `${this.paintInfoUrl}/${specialization_id}`; 
  return this.http.get<any>(url, { headers: this.paintInfokey }).pipe(
    tap(data => {
      if (!data || data.length === 0) {
        console.log('No traders found for the given specialization.');
        
      } else {
        console.log('Traders by specialization:', data);
      }
    }),
    catchError(error => {
      console.error('Error fetching traders by specialization:', error);
      return throwError(error);
    })
  );
}
  
 

getPaintDetails(paintDetailsId: number): Observable<any> {
  if (this.paintCache[paintDetailsId]) {
  return of(this.paintCache[paintDetailsId]);
}


const url = `${this.paintDetailsUrl}?id=${paintDetailsId}`; // Use query parameter
return this.http.get<any>(url, { headers: this.paintDetailskey }).pipe(
  tap(data => {
    this.paintCache[paintDetailsId] = data; // Cache the data
  }),
  catchError(error => {
    console.error('Error fetching trader details:', error);
    return throwError(error);
  })
);
}

private selectedPaintSource = new BehaviorSubject<any>(null);
selectedPaint$ = this.selectedPaintSource.asObservable();


setSelectedPaint(paint: any): void {
this.selectedPaintSource.next(paint);
}


clearSelectedTrader(): void {
this.selectedPaintSource.next(null);
}
}



