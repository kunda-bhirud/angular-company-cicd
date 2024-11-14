import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders, HttpParams } from '@angular/common/http';
import { Observable, throwError, BehaviorSubject } from 'rxjs';
import { catchError, tap } from 'rxjs/operators';

import { UserType,ApiResponse } from '../restaurant-interface';

@Injectable({
  providedIn: 'root'
})

/**
 * Service to manage interactions with the restaurant-related APIs, including fetching restaurant specializations,
 * details by ID, and specific restaurant information based on specialization.
 */

export class RestaurantService {

 /** API endpoint URLs used in the RestaurantService to fetch various restaurant data */
  private homeRestaurantUrl = "https://6pplp3qbpi.execute-api.us-east-1.amazonaws.com/devStage/getRestaurantSpecialization";
  private listRestaurantDetailsUrl = "https://39tj1ybkag.execute-api.us-east-1.amazonaws.com/devStage/getRestaurantDetails?id=1";
  private restaurantInfoUrl = "https://h5z8c2zosf.execute-api.us-east-1.amazonaws.com/devStage/getRestaurantInfo?specialization_id=3";

 /**
 * HTTP headers containing API keys for authorization, used when making requests to secure endpoints.
 * - `homeHeaders`: Header for the homeRestaurantUrl endpoint
 * - `listHeaders`: Header for the listRestaurantDetailsUrl endpoint
 * - `detailsHeaders`: Header for the restaurantInfoUrl endpoint
 */
  private homeHeaders = new HttpHeaders({ 'x-api-key': 'JGTiFP8QpO1WEHEpyqYVf6y19IBLyWQ88Ytg4fVS' });
  private listHeaders = new HttpHeaders({ 'x-api-key': 'KIRGSuGX8T3L2zOE5zZUh5beLJny6zEWaPLl2bNw' });
  private detailsHeaders = new HttpHeaders({ 'x-api-key': 'WgtvVfsPAv7Mn8KZ7mciT2tjAihXcaue6OUbbKyo' });

  constructor(private http: HttpClient) {}

/**
   * Fetches restaurant specializations from the API.
   * @returns An Observable of ApiResponse containing restaurant specialization data.
   */
  getRestaurantSpecialization(): Observable<ApiResponse> {
    return this.http.get<ApiResponse>(this.homeRestaurantUrl, { headers: this.homeHeaders }).pipe(
      tap(data => console.log('Restaurant specialization data:', data)),
      catchError(error => {
        console.error('Error fetching restaurant specialization:', error);
        return throwError(error);
      })
    );
  }

    /**
   * Fetches detailed information of a restaurant by its ID.
   * @param restaurantId - The unique identifier of the restaurant.
   * @returns An Observable of ApiResponse containing restaurant details.
   */
  getRestaurantDetails(restaurantId: number): Observable<ApiResponse> {
    const params = new HttpParams().set('id', restaurantId.toString());
    return this.http.get<ApiResponse>(this.listRestaurantDetailsUrl, { headers: this.listHeaders, params }).pipe(
      tap(data => console.log('Restaurant details:', data)),
      catchError(error => {
        console.error('Error fetching restaurant details:', error);
        return throwError(error);
      })
    );
  }

  /**
   * Fetches information about a specific restaurant based on specialization and sub-specialization IDs.
   * @param specializationId - The ID of the restaurant's main specialization.
   * @param subSpecializationId - The ID of the restaurant's sub-specialization.
   * @returns An Observable of ApiResponse containing restaurant information.
   */
  getRestaurantInfo(specializationId: number, subSpecializationId: number): Observable<ApiResponse> {
    const params = new HttpParams()
      .set('specialization_id', specializationId.toString())
      .set('sub_specialization_id', subSpecializationId.toString());
    return this.http.get<ApiResponse>(this.restaurantInfoUrl, { headers: this.detailsHeaders, params }).pipe(
      tap(data => console.log('Restaurant info:', data)),
      catchError(error => {
        console.error('Error fetching restaurant info:', error);
        return throwError(error);
      })
    );
  }

   /** BehaviorSubject to hold the selected restaurant's data */
  private selectedRestaurantSource = new BehaviorSubject<UserType | undefined>(undefined);
  selectedRestaurant$ = this.selectedRestaurantSource.asObservable();

  /** Observable of the selected restaurant's data, to be subscribed to by other components. */
  setSelectedRestaurant(restaurant: UserType): void {
    this.selectedRestaurantSource.next(restaurant);
  }

  /** Clears the currently selected restaurant data */
  clearSelectedRestaurant(): void {
    this.selectedRestaurantSource.next(undefined);
  }
}
