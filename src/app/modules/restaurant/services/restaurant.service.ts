import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable, throwError } from 'rxjs';
import { catchError } from 'rxjs/operators';
@Injectable({
  providedIn: 'root',
})
export class RestaurantService {
  getMockServiceCategories() {
    throw new Error('Method not implemented.');
  }

  private baseUrl = "https://6pplp3qbpi.execute-api.us-east-1.amazonaws.com/devStage/getRestaurantSpecialization";
  private headers = new HttpHeaders({
    'x-api-key': 'JGTiFP8QpO1WEHEpyqYVf6y19IBLyWQ88Ytg4fVS',
  });

  private restaurantlistUrl = "https://h5z8c2zosf.execute-api.us-east-1.amazonaws.com/devStage/getRestaurantInfo?specialization_id=3";
  private restaurantlistKey = new HttpHeaders({
    'x-api-key': 'WgtvVfsPAv7Mn8KZ7mciT2tjAihXcaue6OUbbKyo',
  });

  private restaurantDetailUrl = "https://39tj1ybkag.execute-api.us-east-1.amazonaws.com/devStage/getRestaurantDetails?id=1";
  private restaurantDetailKey = new HttpHeaders({
    'x-api-key': 'KIRGSuGX8T3L2zOE5zZUh5beLJny6zEWaPLl2bNw',
  });

  constructor(private http: HttpClient) {}

  getRestaurantSpecialization(specializationId: number): Observable<any> {
    return this.http.get<any>(this.restaurantlistUrl, { headers: this.restaurantlistKey }).pipe(
      catchError(error => {
        console.error('Error fetching restaurant specialization:', error);
        return throwError(error);
      })
    );
  }

  getRestaurantDetails(restaurantId:number): Observable<any> {
    return this.http.get<any>(this.restaurantDetailUrl, { headers: this.restaurantDetailKey }).pipe(
      catchError(error => {
        console.error('Error fetching restaurant details:', error);
        return throwError(error);
      })
    );
  }

  getRestaurantData(): Observable<any> {
    return this.http.get<any>(this.baseUrl, { headers: this.headers }).pipe(
      catchError(error => {
        console.error('Error fetching restaurant data:', error);
        return throwError(error);
      })
    );
  }
}