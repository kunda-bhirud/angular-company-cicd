import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders, HttpParams } from '@angular/common/http';
import { Observable, throwError } from 'rxjs';
import { catchError, tap } from 'rxjs/operators';
import { BehaviorSubject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class RestaurantService {

 // API endpoint URLs for different restaurant data
  private homeRestaurantUrl = "https://6pplp3qbpi.execute-api.us-east-1.amazonaws.com/devStage/getRestaurantSpecialization";
  private listRestaurantDetailsUrl = "https://39tj1ybkag.execute-api.us-east-1.amazonaws.com/devStage/getRestaurantDetails?id=1";
  private restaurantInfoUrl = "https://h5z8c2zosf.execute-api.us-east-1.amazonaws.com/devStage/getRestaurantInfo?specialization_id=3";

   // API keys for authorization, specific to each endpoint
  private homeHeaders = new HttpHeaders({
    'x-api-key': 'JGTiFP8QpO1WEHEpyqYVf6y19IBLyWQ88Ytg4fVS'
  });

  private listHeaders = new HttpHeaders({
    'x-api-key': 'KIRGSuGX8T3L2zOE5zZUh5beLJny6zEWaPLl2bNw'
  });

  private detailsHeaders = new HttpHeaders({
    'x-api-key': 'WgtvVfsPAv7Mn8KZ7mciT2tjAihXcaue6OUbbKyo'
  });

  constructor(private http: HttpClient) { }

   // Fetches restaurant specializations from the API(Specializationpage)
  getRestaurantSpecialization(): Observable<any> {
    return this.http.get<any>(this.homeRestaurantUrl, { headers: this.homeHeaders }).pipe(
      tap((data: any) => {
        console.log('Restaurant specialization data:', data);// Log fetched data for debugging
      }),
      catchError(error => {
        console.error('Error fetching restaurant specialization:', error);// Handle and log errors
        return throwError(error);// Propagate the error to subscribers
      })
    );
  }

    // Fetches detailed information of a restaurant by ID(Detailspage)
  getRestaurantDetails(restaurantId: number): Observable<any> {
    const params = new HttpParams().set('id', restaurantId.toString());// Use HttpParams for query parameters
    return this.http.get<any>(this.listRestaurantDetailsUrl, { headers: this.listHeaders, params }).pipe(
      tap((data: any) => {
        console.log('Restaurant details:', data);// Log fetched data for debugging
      }),
      catchError(error => {
        console.error('Error fetching restaurant details:', error);// Handle and log errors
        return throwError(error);// Propagate the error to subscribers
      })
    );
  }

   // Fetches information about a specific restaurant specialization and sub-specialization(Infopage)
  getRestaurantInfo(specializationId: number, subSpecializationId: number): Observable<any> {
    const params = new HttpParams()
      .set('specialization_id', specializationId.toString())
      .set('sub_specialization_id', subSpecializationId.toString());// Use HttpParams for multiple query parameters
    return this.http.get<any>(this.restaurantInfoUrl, { headers: this.detailsHeaders, params }).pipe(
      tap((data: any) => {
        console.log('Restaurant info:', data);// Log fetched data for debugging
      }),
      catchError(error => {
        console.error('Error fetching restaurant info:', error); // Handle and log errors
        return throwError(error);// Propagate the error to subscribers
      })
    );
  }

  // BehaviorSubject to hold the selected restaurant's data
  private selectedRestaurantSource = new BehaviorSubject<any>(null);
  selectedRestaurant$ = this.selectedRestaurantSource.asObservable();// Observable to expose the current selection

  // Method to update the selected restaurant
  setSelectedRestaurant(restaurant: any): void {
    this.selectedRestaurantSource.next(restaurant);// Emit new selection data
  }

  // Method to clear the selected restaurant
  clearSelectedRestaurant(): void {
    this.selectedRestaurantSource.next(null);// Reset to null to clear the selection
  }
}
