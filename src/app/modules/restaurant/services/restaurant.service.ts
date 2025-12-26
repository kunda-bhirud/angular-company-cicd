  import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders, HttpParams } from '@angular/common/http';
import { Observable, throwError, BehaviorSubject } from 'rxjs';
import { catchError, tap,map } from 'rxjs/operators';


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
  private homeRestaurantUrl = "https://er9u0t1ftg.execute-api.ap-south-1.amazonaws.com/devStage/getRestaurantSpecialization";
  private listRestaurantDetailsUrl = "https://er9u0t1ftg.execute-api.ap-south-1.amazonaws.com/devStage/getRestaurantDetails";
  private restaurantInfoUrl = "https://er9u0t1ftg.execute-api.ap-south-1.amazonaws.com/devStage/getRestaurantInfo";

 /**
 * HTTP headers containing API keys for authorization, used when making requests to secure endpoints.
 * - `homeHeaders`: Header for the homeRestaurantUrl endpoint
 * - `listHeaders`: Header for the listRestaurantDetailsUrl endpoint
 * - `detailsHeaders`: Header for the restaurantInfoUrl endpoint
 */
  private homeHeaders = new HttpHeaders({ 'x-api-key': 'jxK1bKBOYQLD4ZZn9B6i1mQl20BGhvQ3TBippZq6' });
  private listHeaders = new HttpHeaders({ 'x-api-key': 'jxK1bKBOYQLD4ZZn9B6i1mQl20BGhvQ3TBippZq6' });
  private detailsHeaders = new HttpHeaders({ 'x-api-key': 'jxK1bKBOYQLD4ZZn9B6i1mQl20BGhvQ3TBippZq6' });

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
getRestaurantDetails(restaurantId: number) {
  const url = `https://er9u0t1ftg.execute-api.ap-south-1.amazonaws.com/devStage/getRestaurantDetails?id=${restaurantId}`;

  return this.http.get(url, { headers: this.listHeaders }).pipe(
    tap(res => console.log("API RAW RESPONSE =>", res)),
    catchError(err => {
      console.log("API ERROR =>", err);
      return throwError(() => err);
    })
  );
}


  /**
   * Fetches information about a specific restaurant based on specialization and sub-specialization IDs.
   * @param specializationId - The ID of the restaurant's main specialization.
   * @param subSpecializationId - The ID of the restaurant's sub-specialization.
   * @returns An Observable of ApiResponse containing restaurant information.
   */
getRestaurantInfo(specializationId: number, subSpecializationId: number) {
  const url = `https://er9u0t1ftg.execute-api.ap-south-1.amazonaws.com/devStage/getRestaurantInfo?specialization_id=${specializationId}&sub_specialization_id=${subSpecializationId}`;
  
  const headers = new HttpHeaders({
    'x-api-key': 'jxK1bKBOYQLD4ZZn9B6i1mQl20BGhvQ3TBippZq6'
  });

  return this.http.get<ApiResponse>(url, { headers }).pipe(
    tap(data => console.log('Restaurant info:', data)),
    catchError(error => {
      console.error('Error fetching restaurant info:', error);
      return throwError(() => error);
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
