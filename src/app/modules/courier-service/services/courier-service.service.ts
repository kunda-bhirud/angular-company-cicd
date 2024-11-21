import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders, HttpParams } from '@angular/common/http';
import { Observable, throwError } from 'rxjs';
import { catchError, tap } from 'rxjs/operators';
import { BehaviorSubject } from 'rxjs';
import { ApiResponse, UserType } from '../courier-service-interface';

/**
 * Service to handle courier service-related API calls and data management.
 */
@Injectable({
  providedIn: 'root'
})
export class CourierServicesService {

  /** API URL to fetch courier services specialization */
  private homeCourierServicesUrl = "https://uqzff9sf66.execute-api.us-east-1.amazonaws.com/devStage/getCarServiceSpecialization";

  /** API URL to fetch courier services details by ID */
  private listCourierServicesDetailsUrl = "https://1136nssnqe.execute-api.us-east-1.amazonaws.com/devStage/getCarServiceDetails?id=3";

  /** API URL to fetch courier services info by specialization */
  private courierServicesInfoUrl = "https://4as64sgyv7.execute-api.us-east-1.amazonaws.com/devStage/getCarServiceInfo?specialization_id=1";

  /** Headers for courier services specialization API */
  private homeHeaders = new HttpHeaders({
    'x-api-key': 'MS5cFfOVzV5PME18o4eu99FREjWgnJfN4X5cIcr1'
  });

  /** Headers for courier services details API */
  private listHeaders = new HttpHeaders({
    'x-api-key': 'SOJN8Uxqhw6bzxPBcVX8N47yuMurvmELymqlFLk4'
  });

  /** Headers for courier services info API */
  private detailsHeaders = new HttpHeaders({
    'x-api-key': 'YmbDRF7YsF6DZzjBweDHS8UtBaFB2IEV2AqaUmYm'
  });

  /**
   * Constructor to inject dependencies.
   * @param http - HttpClient for making HTTP requests.
   */
  constructor(private http: HttpClient) { }

  /**
   * Fetches courier services specialization data.
   * @returns Observable of `ApiResponse` containing specialization data.
   */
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

  /**
   * Fetches courier services details for a specific service ID.
   * @param courierServiceId - ID of the courier service to fetch details for.
   * @returns Observable of `ApiResponse` containing service details.
   */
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

  /**
   * Fetches courier services information by specialization and sub-specialization IDs.
   * @param specializationId - ID of the specialization.
   * @param subSpecializationId - ID of the sub-specialization.
   * @returns Observable of `ApiResponse` containing service information.
   */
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

  /** BehaviorSubject to manage the currently selected courier service. */
  private selectedCourierServicesSource = new BehaviorSubject<UserType | undefined>(undefined);

  /** Observable to listen for changes to the selected courier service. */
  selectedCourierServices$ = this.selectedCourierServicesSource.asObservable();

  /**
   * Updates the selected courier service.
   * @param courierService - The `UserType` object representing the selected courier service.
   */
  setSelectedCourierServices(courierService: UserType)  {
    this.selectedCourierServicesSource.next(courierService);
  }

  /**
   * Clears the currently selected courier service.
   */
  clearSelectedCourierServices() {
    this.selectedCourierServicesSource.next(undefined);
  }
}
