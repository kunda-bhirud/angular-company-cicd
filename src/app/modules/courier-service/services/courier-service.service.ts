import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders, HttpParams } from '@angular/common/http';
import { Observable, throwError } from 'rxjs';
import { catchError, tap } from 'rxjs/operators';
import { BehaviorSubject } from 'rxjs';
import { ApiResponse,UserType } from '../courier-service-interface';

@Injectable({
  providedIn: 'root'
})
export class CourierServicesService {

  private homeCourierServicesUrl = "https://uqzff9sf66.execute-api.us-east-1.amazonaws.com/devStage/getCarServiceSpecialization";
  private listCourierServicesDetailsUrl = "https://1136nssnqe.execute-api.us-east-1.amazonaws.com/devStage/getCarServiceDetails?id=3";
  private courierServicesInfoUrl = "https://4as64sgyv7.execute-api.us-east-1.amazonaws.com/devStage/getCarServiceInfo?specialization_id=1";
  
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

  getCourierServicesSpecialization(): Observable<ApiResponse> {
    return this.http.get<ApiResponse>(this.homeCourierServicesUrl, { headers: this.homeHeaders }).pipe(
      tap((data: ApiResponse) => {
        console.log('Courier services specialization data:', data);
      }),
      catchError(error => {
        console.error('Error fetching courier services specialization:', error);
        return throwError(error);
      })
    );
  }

  getCourierServicesDetails(courierServiceId: number): Observable<ApiResponse> {
    const params = new HttpParams().set('id', courierServiceId.toString());
    return this.http.get<ApiResponse>(this.listCourierServicesDetailsUrl, { headers: this.listHeaders, params }).pipe(
      tap((data: ApiResponse) => {
        console.log('Courier services details:', data);
      }),
      catchError(error => {
        console.error('Error fetching courier services details:', error);
        return throwError(error);
      })
    );
  }

  getCourierServicesInfo(specializationId: number, subSpecializationId: number): Observable<ApiResponse> {
    const params = new HttpParams()
      .set('specialization_id', specializationId.toString())
      .set('sub_specialization_id', subSpecializationId.toString());
    return this.http.get<ApiResponse>(this.courierServicesInfoUrl, { headers: this.detailsHeaders, params }).pipe(
      tap((data: ApiResponse) => {
        console.log('Courier services info:', data);
      }),
      catchError(error => {
        console.error('Error fetching courier services info:', error);
        return throwError(error);
      })
    );
  }
  
  private selectedCourierServicesSource = new BehaviorSubject<UserType | undefined>(undefined);
  selectedCourierServices$ = this.selectedCourierServicesSource.asObservable();

  setSelectedCourierServices(courierService: UserType): void {
    this.selectedCourierServicesSource.next(courierService);
  }

  clearSelectedCourierServices(): void {
    this.selectedCourierServicesSource.next(undefined);
  }
}
