import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders, HttpParams } from '@angular/common/http';
import { Observable, throwError } from 'rxjs';
import { catchError, tap } from 'rxjs/operators';
import { BehaviorSubject } from 'rxjs';
@Injectable({
  providedIn: 'root'
})
export class FurnitureService {

  private homeFurnitureUrl = "https://l6wlnfrune.execute-api.us-east-1.amazonaws.com/devStage/getSanitarywareSpecialization";
  private listFurnitureDetailsUrl = "https://5dk7ovm7bg.execute-api.us-east-1.amazonaws.com/devStage/getFurnitureInfo?specialization_id=1";
  private furnitureInfoUrl = "https://2yu4qi48ah.execute-api.us-east-1.amazonaws.com/devStage/getSanitarywareInfo?specialization_id=1&sub_specialization_id=7";
  
  private homeHeaders = new HttpHeaders({
    'x-api-key': 'Gf7xnOMPEZKsJRfPI1W4aiChSYL7s1s89QcVOf4d'
  });

  private listHeaders = new HttpHeaders({
    'x-api-key': 'dtzan9DSVd4W3V2gZJ09V8iFJ8wK6ucv2oVbSDlA'
  });

  private detailsHeaders = new HttpHeaders({
    'x-api-key': 'qs8IoVasmvnk4VJObFa10ZCe6T8Lv36JVGMiH630'
  });

  constructor(private http: HttpClient) { }

  getFurnitureSpecialization(): Observable<any> {
    return this.http.get<any>(this.homeFurnitureUrl, { headers: this.homeHeaders }).pipe(
      tap((data: any) => {
        console.log('Furniture specialization data:', data);
      }),
      catchError(error => {
        console.error('Error fetching furniture specialization:', error);
        return throwError(error);
      })
    );
  }

  getFurnitureDetails(furnitureId: number): Observable<any> {
    const params = new HttpParams().set('id', furnitureId.toString());
    return this.http.get<any>(this.listFurnitureDetailsUrl, { headers: this.listHeaders, params }).pipe(
      tap((data: any) => {
        console.log('Furniture details:', data);
      }),
      catchError(error => {
        console.error('Error fetching furniture details:', error);
        return throwError(error);
      })
    );
  }

  getFurnitureInfo(specializationId: number, subSpecializationId: number): Observable<any> {
    const params = new HttpParams()
      .set('specialization_id', specializationId.toString())
      .set('sub_specialization_id', subSpecializationId.toString());
    return this.http.get<any>(this.furnitureInfoUrl, { headers: this.detailsHeaders, params }).pipe(
      tap((data: any) => {
        console.log('Furniture info:', data);
      }),
      catchError(error => {
        console.error('Error fetching furniture info:', error);
        return throwError(error);
      })
    );
  }
  // Other methods and HTTP logic as you've already implemented

  // BehaviorSubject to hold the selected trader's data
  private selectedFurnitureSource = new BehaviorSubject<any>(null);
  selectedFurniture$ = this.selectedFurnitureSource.asObservable();

  // Method to update the selected trader
  setSelectedFurniture(Furniture: any): void {
    this.selectedFurnitureSource.next(Furniture);
  }

  // Method to clear the selected trader
  clearSelectedFurniture(): void {
    this.selectedFurnitureSource.next(null);
  }
}
