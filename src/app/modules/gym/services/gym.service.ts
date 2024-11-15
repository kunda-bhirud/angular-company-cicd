import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable, of, throwError } from 'rxjs';
import { catchError, tap } from 'rxjs/operators';
import { BehaviorSubject } from 'rxjs';

import { GymApiResponse, GymUser } from '../gym-interface';


/**
* GymService provides methods to fetch and manage gym data
* from an external API. It also manages selected gym information 
* via a BehaviorSubject.
*/
@Injectable({
  providedIn: 'root'
})

export class GymService {
  private  gymUrl = "https://s5i1m616j0.execute-api.us-east-1.amazonaws.com/devStage/getPaintSpecialization";
  private headers = new HttpHeaders({
    'x-api-key': 'O0TpYAIuhI8Zp0w5SnG49ayXFnj6B1cqvA5VX3kd',
  });

  private gymInfoUrl = "https://93gx73sybe.execute-api.us-east-1.amazonaws.com/devStage/getPaintInfo?specialization_id=1";
  private gymInfoHeaders = new HttpHeaders({
    'x-api-key': 'KvqqlGETKg6yo3Q3nqAeX2bEllhGyZRu9ydni8kc',
  });
  
  private gymDetailsUrl = "https://4as64sgyv7.execute-api.us-east-1.amazonaws.com/devStage/getGymDetails?id=1";
  private gymDetailsHeaders = new HttpHeaders({
    'x-api-key': 'YmbDRF7YsF6DZzjBweDHS8UtBaFB2IEV2AqaUmYm',
  });

  private gymCache: { [key: string]: GymApiResponse } = {}; 
  private selectedGymSource = new BehaviorSubject<GymUser | undefined >(undefined);

  selectedGym$ = this.selectedGymSource.asObservable();

  constructor(private http: HttpClient) {}

   /**
  * Fetches gym data from the API.
  * @returns {Observable<GymApiResponse>} An observable containing gym data.
  */
  getGyms(): Observable<GymApiResponse> {
    return this.http.get<GymApiResponse>(this.gymUrl, { headers: this.headers }).pipe(
      tap((data: GymApiResponse) => console.log('Gym data:', data)),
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
  getGymsBySpecialization(specializationId: number): Observable<GymApiResponse> {
    const url = `${this.gymInfoUrl}?specialization_id=${specializationId}`;
    return this.http.get<GymApiResponse>(url, { headers: this.gymInfoHeaders }).pipe(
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
  getGymDetails(gymId: number): Observable<GymApiResponse> {
    if (this.gymCache[gymId]) {
      return of(this.gymCache[gymId]);
    }
    const url = `${this.gymDetailsUrl}?id=${gymId}`;
    return this.http.get<GymApiResponse>(url, { headers: this.gymDetailsHeaders }).pipe(
      tap(data => {
        this.gymCache[gymId] = data;
      }),
      catchError(error => {
        console.error('Error fetching gym details:', error);
        return throwError(error);
      })
    );
  }

  setSelectedGym(gym: GymUser): void {
    this.selectedGymSource.next(gym);
  }

  clearSelectedGym(): void {
    this.selectedGymSource.next(undefined);
  }
  
}