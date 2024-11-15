import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable, of, throwError } from 'rxjs';
import { catchError, tap } from 'rxjs/operators';
import { BehaviorSubject } from 'rxjs';

import { IBikeUser, IApiResponse } from '../bike-interfaces';

/**
* BikeService provides methods to fetch and manage bike data
* from an external API. It also manages selected bike information 
* via a BehaviorSubject.
*/
@Injectable({
  providedIn: 'root'
})

export class BikeService {
  private bikeUrl = "https://4as64sgyv7.execute-api.us-east-1.amazonaws.com/devStage/getBikeServiceSpecialization?specialization_id";
  private headers = new HttpHeaders({
    'x-api-key': 'YmbDRF7YsF6DZzjBweDHS8UtBaFB2IEV2AqaUmYm',
  });

  private bikeInfoUrl = "https://4as64sgyv7.execute-api.us-east-1.amazonaws.com/devStage/getBikeServiceInfo?specialization_id=1";
  private bikeInfokey = new HttpHeaders({
    'x-api-key': 'YmbDRF7YsF6DZzjBweDHS8UtBaFB2IEV2AqaUmYm',
  });

  private bikeDetailsUrl = "https://4as64sgyv7.execute-api.us-east-1.amazonaws.com/devStage/getBikeServiceDetails?id=1";
  private bikeDetailskey = new HttpHeaders({
    'x-api-key': 'YmbDRF7YsF6DZzjBweDHS8UtBaFB2IEV2AqaUmYm',
  });

  private bikeCache: { [key: string]: IApiResponse } = {};
  private selectedBikeSource = new BehaviorSubject<IBikeUser | undefined>(undefined);
  selectedBike$ = this.selectedBikeSource.asObservable();

  constructor(private http: HttpClient) { }

  /**
  * Fetches bike data from the API.
  * @returns {Observable<IApiResponse>} An observable containing bike data.
  */
  getBike(): Observable<IApiResponse> {
    return this.http.get<IApiResponse>(this.bikeUrl, { headers: this.headers }).pipe(
      tap((data: IApiResponse) => console.log('Bike data:', data)),
      catchError(error => {
        console.error('Error fetching bike:', error);
        return throwError(error);
      })
    );
  }

  /**
   * Fetches bike data by specialization ID from the API.
   * @param {number} specialization_id The ID of the specialization to fetch bikes by.
   * @returns {Observable<IApiResponse>} An observable containing bike data for the given specialization.
   */
  getBikeBySpecialization(specialization_id: number): Observable<IApiResponse> {
    const url = `${this.bikeInfoUrl}/${specialization_id}`;
    return this.http.get<IApiResponse>(url, { headers: this.bikeInfokey }).pipe(
      tap(data => {
        if (!data || data.body.length === 0) {
          console.log('No bike found for the given specialization.');

        } else {
          console.log('bike by specialization:', data);
        }
      }),
      catchError(error => {
        console.error('Error fetching bike by specialization:', error);
        return throwError(error);
      })
    );
  }


  /**
   * Fetches bike details by ID from the API and caches the result.
   * @param {number} bikeDetailsId The ID of the bike details to fetch.
   * @returns {Observable<ApiResponse>} An observable containing the bike details.
   */
  getBikeDetails(bikeDetailsId: number): Observable<IApiResponse> {
    if (this.bikeCache[bikeDetailsId]) {
      return of(this.bikeCache[bikeDetailsId]);
    } const url = `${this.bikeDetailsUrl}?id=${bikeDetailsId}`; // Use query parameter
    return this.http.get<IApiResponse>(url, { headers: this.bikeDetailskey }).pipe(
      tap(data => {
        this.bikeCache[bikeDetailsId] = data; // Cache the data
      }),
      catchError(error => {
        console.error('Error fetching trader details:', error);
        return throwError(error);
      })
    );
  }
  setSelectedBike(bike: IBikeUser): void {
    this.selectedBikeSource.next(bike);
  }
  clearSelectedTrader(): void {
    this.selectedBikeSource.next(undefined);
  }
}