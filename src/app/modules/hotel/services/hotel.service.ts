import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders, HttpParams } from '@angular/common/http';
import { BehaviorSubject, Observable, throwError, of } from 'rxjs'; // Ensure 'of' is imported
import { catchError, tap } from 'rxjs/operators';

import { UserType, ApiResponse } from '../hotel-interface';

@Injectable({
  providedIn: 'root'
})
export class HotelService {
  updateSelectedHotel(hotelDetails: UserType[]) {
    throw new Error('Method not implemented.');
  }
  selectedhotel$!: ApiResponse;

  private hotelUrl = "https://4as64sgyv7.execute-api.us-east-1.amazonaws.com/devStage/getHotelSpecialization";
  private hotelApiUrl = 'https://4as64sgyv7.execute-api.us-east-1.amazonaws.com/devStage/getHotelInfo';
  private headers = new HttpHeaders({
    'x-api-key': 'YmbDRF7YsF6DZzjBweDHS8UtBaFB2IEV2AqaUmYm'
  });

  private hotelDetailsUrl = "https://4as64sgyv7.execute-api.us-east-1.amazonaws.com/devStage/getHotelDetails";
  private hotelDetailskey = new HttpHeaders({
    'x-api-key': 'YmbDRF7YsF6DZzjBweDHS8UtBaFB2IEV2AqaUmYm',
  });

  private hotelCache: { [key: string]: ApiResponse } = {}; 
  private selectedHotelSource = new BehaviorSubject<UserType | undefined>(undefined);
  selectedHotel$ = this.selectedHotelSource.asObservable();

   /**
   * Constructor for HotelService
   * @param http HttpClient - Angular HttpClient for making HTTP requests
   */
  constructor(private http: HttpClient) {}

   /**
   * Fetches the hotel specialization data from the API.
   * @returns {Observable<ApiResponse>} - Observable containing the API response
   */
  getHotel(): Observable<ApiResponse> {
    return this.http.get<ApiResponse>(this.hotelUrl, { headers: this.headers }).pipe(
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
   * Fetches hotel information based on specialization ID.
   * @param {number} specializationId - ID of the hotel specialization
   * @returns {Observable<ApiResponse>} - Observable containing the API response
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
   * Fetches detailed information for a specific hotel by ID, utilizing a cache to reduce network requests.
   * @param {number} hotelDetailsId - ID of the hotel to retrieve details for
   * @returns {Observable<ApiResponse>} - Observable containing the hotel details
   */
  getHotelDetails(hotelDetailsId: number): Observable<ApiResponse> {
    if (this.hotelCache[hotelDetailsId]) {
      return of(this.hotelCache[hotelDetailsId]);
    }
  
    const url = `${this.hotelDetailsUrl}?id=${hotelDetailsId}`; // Corrected this line
    return this.http.get<ApiResponse>(url, { headers: this.hotelDetailskey }).pipe(
      tap(data => {
        this.hotelCache[hotelDetailsId] = data;
      }),
      catchError(error => {
        console.error('Error fetching hotel details:', error);
        return throwError(error);
      })
    );
  }
  
  /**
   * Sets the selected hotel in the observable stream.
   * @param {UserType} hotel - Hotel object to be selected
   */
  setSelectedHotel(hotel: UserType): void {
    this.selectedHotelSource.next(hotel);
  }

  /**
   * Clears the selected hotel from the observable stream.
   */
  clearSelectedHotel(): void {
    this.selectedHotelSource.next(undefined);
  }
}