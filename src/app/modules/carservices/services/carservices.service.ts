import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders, HttpParams } from '@angular/common/http';
import { Observable, throwError } from 'rxjs';
import { catchError, tap } from 'rxjs/operators';
import { BehaviorSubject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class CarServicesService {

  private homeCarServicesUrl = "https://uqzff9sf66.execute-api.us-east-1.amazonaws.com/devStage/getCarServiceSpecialization";
  private listCarServicesDetailsUrl = "https://1136nssnqe.execute-api.us-east-1.amazonaws.com/devStage/getCarServiceDetails?id=3";
  private carServicesInfoUrl = "https://4as64sgyv7.execute-api.us-east-1.amazonaws.com/devStage/getCarServiceInfo?specialization_id=1";
  
  private homeHeaders = new HttpHeaders({
    'x-api-key': 'MS5cFfOVzV5PME18o4eu99FREjWgnJfN4X5cIcr1'
  });

  private listHeaders = new HttpHeaders({
    'x-api-key': 'SOJN8Uxqhw6bzxPBcVX8N47yuMurvmELymqlFLk4'
  });

  private detailsHeaders = new HttpHeaders({
    'x-api-key': 'YmbDRF7YsF6DZzjBweDHS8UtBaFB2IEV2AqaUmYm'
  });

  constructor(private http: HttpClient) { }

  getCarServicesSpecialization(): Observable<any> {
    return this.http.get<any>(this.homeCarServicesUrl, { headers: this.homeHeaders }).pipe(
      tap((data: any) => {
        console.log('Car services specialization data:', data);
      }),
      catchError(error => {
        console.error('Error fetching car services specialization:', error);
        return throwError(error);
      })
    );
  }

  getCarServicesDetails(carServicesId: number): Observable<any> {
    const params = new HttpParams().set('id', carServicesId.toString());
    return this.http.get<any>(this.listCarServicesDetailsUrl, { headers: this.listHeaders, params }).pipe(
      tap((data: any) => {
        console.log('Car services details:', data);
      }),
      catchError(error => {
        console.error('Error fetching car services details:', error);
        return throwError(error);
      })
    );
  }

  getCarServicesInfo(specializationId: number, subSpecializationId: number): Observable<any> {
    const params = new HttpParams()
      .set('specialization_id', specializationId.toString())
      .set('sub_specialization_id', subSpecializationId.toString());
    return this.http.get<any>(this.carServicesInfoUrl, { headers: this.detailsHeaders, params }).pipe(
      tap((data: any) => {
        console.log('Car services info:', data);
      }),
      catchError(error => {
        console.error('Error fetching car services info:', error);
        return throwError(error);
      })
    );
  }
   
  // BehaviorSubject to hold the selected car service's data
  private selectedCarServicesSource = new BehaviorSubject<any>(null);
  selectedCarServices$ = this.selectedCarServicesSource.asObservable();

  // Method to update the selected car service
  setSelectedCarServices(carServices: any): void {
    this.selectedCarServicesSource.next(carServices);
  }

  // Method to clear the selected car service
  clearSelectedCarServices(): void {
    this.selectedCarServicesSource.next(null);
  }
}
