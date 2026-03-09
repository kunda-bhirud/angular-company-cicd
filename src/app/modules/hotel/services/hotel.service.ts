import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders, HttpParams } from '@angular/common/http';
import { BehaviorSubject, Observable, throwError } from 'rxjs';
import { catchError, tap } from 'rxjs/operators';

import { UserType, ApiResponse } from '../hotel-interface';  

@Injectable({
  providedIn: 'root'
})
export class HotelService {

  private hotelUrl = "https://er9u0t1ftg.execute-api.ap-south-1.amazonaws.com/devStage/getHotelSpecialization"; 
  private hotelDetailsUrl = "https://er9u0t1ftg.execute-api.ap-south-1.amazonaws.com/devStage/getHotelDetails";  
  private hotelApiUrl = "https://er9u0t1ftg.execute-api.ap-south-1.amazonaws.com/devStage/getHotelInfo"; 
  private headers = new HttpHeaders({
    'x-api-key': 'jxK1bKBOYQLD4ZZn9B6i1mQl20BGhvQ3TBippZq6'  
  });

  constructor(private http: HttpClient) { }

  /**
   * Fetches the hotel specialization data from the API.
   * @returns An observable that emits the API response containing hotel specialization data.
   */
  getHotel(): Observable<ApiResponse> {
    return this.http.get<any>(this.hotelUrl, { headers: this.headers }).pipe(
      tap((data: ApiResponse) => {
        console.log('Hotel specialization data:', data);
      }),
      catchError(error => {
        console.error('Error fetching hotel specialization:', error);
        return throwError(error);
      })
    );
  }

   /**
   * Fetches the hotel information based on the provided specialization ID.
   * @param specializationId - The ID of the hotel specialization.
   * @returns An observable that emits the API response containing hotel information.
   */
  getHotelInfo(specializationId: number): Observable<ApiResponse> {
    const params = new HttpParams().set('specialization_id', specializationId.toString());
    return this.http.get<ApiResponse>(this.hotelApiUrl, { headers: this.headers, params }).pipe(
      tap((data: ApiResponse) => {
        console.log('Hotel info:', data);
      }),
      catchError(error => {
        console.error('Error fetching hotel info:', error);
        return throwError(error);
      })
    );
  }

  /**
   * Fetches the hotel details based on the provided hotel ID.
   * @param hotelId - The ID of the hotel.
   * @returns An observable that emits the API response containing hotel details.
   */
  getHotelDetails(hotelId: number): Observable<ApiResponse> {
    const params = new HttpParams().set('id', hotelId.toString());
    return this.http.get<ApiResponse>(this.hotelDetailsUrl, { headers: this.headers, params }).pipe(
      tap((data: ApiResponse) => {
        console.log('Hotel details:', data);
      }),
      catchError(error => {
        console.error('Error fetching hotel details:', error);
        return throwError(error);
      })
    );
  }

    /**
   * A BehaviorSubject to hold the selected hotel's data.
   * This is used for sharing selected hotel data across components.
   */
  private selectedHotelSource = new BehaviorSubject<UserType | undefined>(undefined);
  selectedHotel$ = this.selectedHotelSource.asObservable();

    /**
   * Updates the selected hotel with the provided hotel data.
   * @param hotel - The hotel data to be selected.
   */
  setSelectedHotel(hotel: UserType): void {
    this.selectedHotelSource.next(hotel); 
     sessionStorage.setItem('selectedHotel', JSON.stringify(hotel));  
  }
  /** Clears the currently selected hotel. */
 getStoredHotel(): UserType | undefined {
  const stored = sessionStorage.getItem('selectedHotel');
  return stored ? JSON.parse(stored) : undefined;
}
}
