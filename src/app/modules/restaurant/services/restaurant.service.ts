import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders, HttpParams } from '@angular/common/http';
import { Observable, throwError } from 'rxjs';
import { catchError, tap } from 'rxjs/operators';
import { BehaviorSubject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class RestaurantService {

  private homeRestaurantUrl = "https://6pplp3qbpi.execute-api.us-east-1.amazonaws.com/devStage/getRestaurantSpecialization";

  private listRestaurantDetailsUrl = "https://39tj1ybkag.execute-api.us-east-1.amazonaws.com/devStage/getRestaurantDetails?id=1";

  private restaurantInfoUrl = "https://h5z8c2zosf.execute-api.us-east-1.amazonaws.com/devStage/getRestaurantInfo?specialization_id=3";

  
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

  getRestaurantSpecialization(): Observable<any> {
    return this.http.get<any>(this.homeRestaurantUrl, { headers: this.homeHeaders }).pipe(
      tap((data: any) => {
        console.log('Restaurant specialization data:', data);
      }),
      catchError(error => {
        console.error('Error fetching restaurant specialization:', error);
        return throwError(error);
      })
    );
  }

  getRestaurantDetails(restaurantId: number): Observable<any> {
    const params = new HttpParams().set('id', restaurantId.toString());
    return this.http.get<any>(this.listRestaurantDetailsUrl, { headers: this.listHeaders, params }).pipe(
      tap((data: any) => {
        console.log('Restaurant details:', data);
      }),
      catchError(error => {
        console.error('Error fetching restaurant details:', error);
        return throwError(error);
      })
    );
  }

  getRestaurantInfo(specializationId: number, subSpecializationId: number): Observable<any> {
    const params = new HttpParams()
      .set('specialization_id', specializationId.toString())
      .set('sub_specialization_id', subSpecializationId.toString());
    return this.http.get<any>(this.restaurantInfoUrl, { headers: this.detailsHeaders, params }).pipe(
      tap((data: any) => {
        console.log('Restaurant info:', data);
      }),
      catchError(error => {
        console.error('Error fetching restaurant info:', error);
        return throwError(error);
      })
    );
  }

  // BehaviorSubject to hold the selected restaurant's data
  private selectedRestaurantSource = new BehaviorSubject<any>(null);
  selectedRestaurant$ = this.selectedRestaurantSource.asObservable();

  // Method to update the selected restaurant
  setSelectedRestaurant(restaurant: any): void {
    this.selectedRestaurantSource.next(restaurant);
  }

  // Method to clear the selected restaurant
  clearSelectedRestaurant(): void {
    this.selectedRestaurantSource.next(null);
  }
}
