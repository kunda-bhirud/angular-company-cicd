import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable, catchError, throwError } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
 
export class RestaurantService {

  private url = "https://6pplp3qbpi.execute-api.us-east-1.amazonaws.com/devStage/getRestaurantSpecialization?";
  private headers = new HttpHeaders({
    'x-api-key': 'JGTiFP8QpO1WEHEpyqYVf6y19IBLyWQ88Ytg4fVS',
  });

  constructor(private http: HttpClient) {}

  getrestaurant(): Observable<any> {
    return this.http.get<any>(this.url, { headers: this.headers }).pipe(
      catchError(error => {
        
        console.error('Error fetching beautySpa:', error);
        return throwError(error);
      })
    );
  }
}
