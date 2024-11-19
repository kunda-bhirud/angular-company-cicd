import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders, HttpParams } from '@angular/common/http';
import { BehaviorSubject, Observable, throwError, of } from 'rxjs'; // Ensure 'of' is imported
import { catchError, tap } from 'rxjs/operators';

import { UserType, ApiResponse } from '../hotel-interface';

@Injectable({
  providedIn: 'root'
})
export class HotelService {
  private  gymUrl = "https://4as64sgyv7.execute-api.us-east-1.amazonaws.com/devStage/getHotelSpecialization";
  private headers = new HttpHeaders({
    'x-api-key': 'YmbDRF7YsF6DZzjBweDHS8UtBaFB2IEV2AqaUmYm',
  });

  private gymInfoUrl = "https://4as64sgyv7.execute-api.us-east-1.amazonaws.com/devStage/getHotelInfo?specialization_id=2";
  private gymInfoHeaders = new HttpHeaders({
    'x-api-key': 'YmbDRF7YsF6DZzjBweDHS8UtBaFB2IEV2AqaUmYm',
  });
  
  private gymDetailsUrl = "https://4as64sgyv7.execute-api.us-east-1.amazonaws.com/devStage/getHotelDetails?id=2";
  private gymDetailsHeaders = new HttpHeaders({
    'x-api-key': 'YmbDRF7YsF6DZzjBweDHS8UtBaFB2IEV2AqaUmYm',
  });

  private gymCache: { [key: string]: ApiResponse} = {}; 
  private selectedGymSource = new BehaviorSubject<UserType | undefined >(undefined);

  selectedGym$ = this.selectedGymSource.asObservable();

  constructor(private http: HttpClient) {}

   /**
  * Fetches gym data from the API.
  * @returns {Observable<GymApiResponse>} An observable containing gym data.
  */
  getGyms(): Observable<ApiResponse> {
    return this.http.get<ApiResponse>(this.gymUrl, { headers: this.headers }).pipe(
      tap((data: ApiResponse) => console.log('Gym data:', data)),
      catchError(error => {
        console.error('Error fetching gyms:', error);
        return throwError(error);
      })
    );
  }

    /**
   * Fetches Gym data by specialization ID from the API.
   * @param {number} specialization_id The ID of the specialization to fetch Gym by.
   * @returns {Observable<GymApiResponse>} An observable containing gym data for the given specialization.
   */
  getGymsBySpecialization(specializationId: number): Observable<ApiResponse> {
    const url = `${this.gymInfoUrl}?specialization_id=${specializationId}`;
    return this.http.get<ApiResponse>(url, { headers: this.gymInfoHeaders }).pipe(
      tap(data => {
        if (!data || data.body.length === 0) {
          console.log('No gyms found for the given specialization.');
        } else {
          console.log('Gyms by specialization:', data);
        }
      }),
      catchError(error => {
        console.error('Error fetching gyms by specialization:', error);
        return throwError(error);
      })
    );
  }

  
  /**
   * Fetches gym details by ID from the API and caches the result.
   * @param {number} gymDetailsId The ID of the gym details to fetch.
   * @returns {Observable<GymApiResponse>} An observable containing the gym details.
   */
  getGymDetails(gymId: number): Observable<ApiResponse> {
    if (this.gymCache[gymId]) {
      return of(this.gymCache[gymId]);
    }
    const url = `${this.gymDetailsUrl}?id=${gymId}`;
    return this.http.get<ApiResponse>(url, { headers: this.gymDetailsHeaders }).pipe(
      tap(data => {
        this.gymCache[gymId] = data;
      }),
      catchError(error => {
        console.error('Error fetching gym details:', error);
        return throwError(error);
      })
    );
  }

  setSelectedGym(gym: UserType): void {
    this.selectedGymSource.next(gym);
  }

  clearSelectedGym(): void {
    this.selectedGymSource.next(undefined);
  }
  
}

  