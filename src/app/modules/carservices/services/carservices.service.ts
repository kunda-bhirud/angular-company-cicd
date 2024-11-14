import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders, HttpParams } from '@angular/common/http';
import { Observable, throwError } from 'rxjs';
import { catchError, tap } from 'rxjs/operators';
import { BehaviorSubject } from 'rxjs';

import { UserType,ApiResponse } from '../carservice-interface';

@Injectable({
  providedIn: 'root'
})
export class CarServicesService {

  // API URLs
  private homeCarServicesUrl = "https://uqzff9sf66.execute-api.us-east-1.amazonaws.com/devStage/getCarServiceSpecialization";
  private listCarServicesDetailsUrl = "https://1136nssnqe.execute-api.us-east-1.amazonaws.com/devStage/getCarServiceDetails?id=3";
  private carServicesInfoUrl = "https://4as64sgyv7.execute-api.us-east-1.amazonaws.com/devStage/getCarServiceInfo?specialization_id=1";
  
  // Headers for API requests with different API keys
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

    /**
   * Fetches car services specialization data from the API.
   * @returns An observable of the API response containing car service specializations.
   */
  getCarServicesSpecialization(): Observable<ApiResponse> {
    return this.http.get<ApiResponse>(this.homeCarServicesUrl, { headers: this.homeHeaders }).pipe(
      tap((data: ApiResponse) => {
        console.log('Car services specialization data:', data);
      }),
      catchError(error => {
        console.error('Error fetching car services specialization:', error);
        return throwError(error);
      })
    );
  }

  /**
   * Fetches details for a specific car service by its ID.
   * @param carServicesId - The ID of the car service to fetch details for.
   * @returns An observable of the API response containing car service details.
   */
  getCarServicesDetails(carServicesId: number): Observable<ApiResponse> {
    const params = new HttpParams().set('id', carServicesId.toString());
    return this.http.get<ApiResponse>(this.listCarServicesDetailsUrl, { headers: this.listHeaders, params }).pipe(
      tap((data: ApiResponse) => {
        console.log('Car services details:', data);
      }),
      catchError(error => {
        console.error('Error fetching car services details:', error);
        return throwError(error);
      })
    );
  }

  /**
   * Fetches information for a car service based on specialization and sub-specialization IDs.
   * @param specializationId - The ID of the specialization.
   * @param subSpecializationId - The ID of the sub-specialization.
   * @returns An observable of the API response containing car service information.
   */
  getCarServicesInfo(specializationId: number, subSpecializationId: number): Observable<ApiResponse> {
    const params = new HttpParams()
      .set('specialization_id', specializationId.toString())
      .set('sub_specialization_id', subSpecializationId.toString());
    return this.http.get<ApiResponse>(this.carServicesInfoUrl, { headers: this.detailsHeaders, params }).pipe(
      tap((data: ApiResponse) => {
        console.log('Car services info:', data);
      }),
      catchError(error => {
        console.error('Error fetching car services info:', error);
        return throwError(error);
      })
    );
  }
   
  // BehaviorSubject to hold the selected car service's data
  private selectedCarServicesSource = new BehaviorSubject<UserType | undefined>(undefined);
  selectedCarServices$ = this.selectedCarServicesSource.asObservable();

   /**
   * Updates the selected car service in the BehaviorSubject.
   * @param carServices - The car service to set as selected.
   */
  setSelectedCarServices(carServices: UserType): void {
    this.selectedCarServicesSource.next(carServices);
  }

  /**
   * Clears the selected car service from the BehaviorSubject.
   */
  clearSelectedCarServices(): void {
    this.selectedCarServicesSource.next(undefined);
  }
}
