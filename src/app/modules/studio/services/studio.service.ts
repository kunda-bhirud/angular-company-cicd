import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable, of, throwError } from 'rxjs';
import { catchError, tap } from 'rxjs/operators';
import { UserType, ApiResponse } from '../studio-interface';

/**
 * Service to manage API calls for studio details, specializations, and data caching.
 */
@Injectable({
  providedIn: 'root'
})
export class StudioService {

  /**
   * URL and headers for fetching studio details.
   */
  private studioDetailsUrl = "https://4as64sgyv7.execute-api.us-east-1.amazonaws.com/devStage/getStudioDetails";
  private studioDetailskey = new HttpHeaders({
    'x-api-key': 'YmbDRF7YsF6DZzjBweDHS8UtBaFB2IEV2AqaUmYm',
  });

  /**
   * URL and headers for fetching the list of studio specializations.
   */
  private studioUrl = "https://4as64sgyv7.execute-api.us-east-1.amazonaws.com/devStage/getStudioSpecialization";
  private headers = new HttpHeaders({
    'x-api-key': 'YmbDRF7YsF6DZzjBweDHS8UtBaFB2IEV2AqaUmYm',
  });

  /**
   * URL and headers for fetching studio information by specialization.
   */
  private studioInfoUrl = "https://4as64sgyv7.execute-api.us-east-1.amazonaws.com/devStage/getStudioInfo?specialization_id=1";
  private studioKey = new HttpHeaders({
    'x-api-key': 'YmbDRF7YsF6DZzjBweDHS8UtBaFB2IEV2AqaUmYm',
  });

  /**
   * Cache for storing studio details and specialization data to reduce redundant API calls.
   */
  private studioDetailsCache: { [key: string]: ApiResponse } = {};
  private studioCache: { [key: number]: ApiResponse } = {};

  /**
   * Observable for managing selected studio data across components.
   */
  private selectedStudioSource = new BehaviorSubject<UserType | undefined>(undefined);
  selectedStudio$ = this.selectedStudioSource.asObservable();

  constructor(private http: HttpClient) { }

  /**
   * Fetches the list of studios to be displayed on the Studio home page.
   * @returns Observable of the API response containing studio list data.
   */
  getStudio(): Observable<ApiResponse> {
    return this.http.get<ApiResponse>(this.studioUrl, { headers: this.headers }).pipe(
      tap((data: ApiResponse) => console.log('Studio data:', data)),
      catchError(error => {
        console.error('Error fetching studios:', error);
        return throwError(error);
      })
    );
  }

  /**
   * Fetches studio data by a specific specialization ID.
   * @param specializationId - ID of the specialization to filter studios.
   * @returns Observable of the API response containing studio information for the given specialization.
   */
  getStudioBySpecialization(specializationId: number): Observable<ApiResponse> {
    const url = `${this.studioInfoUrl}&specialization_id=${specializationId}`;
    return this.http.get<ApiResponse>(url, { headers: this.studioKey }).pipe(
      tap(data => console.log('Studio by specialization:', data)),
      catchError(error => {
        console.error('Error fetching studio by specialization:', error);
        return throwError(error);
      })
    );
  }

  /**
   * Fetches detailed information of a specific studio by its ID.
   * If available, returns the cached data instead of making an API call.
   * @param studioDetailsId - ID of the studio to retrieve details for.
   * @returns Observable of the API response containing detailed studio information.
   */
  getStudioDetails(studioDetailsId: number): Observable<ApiResponse> {
    if (this.studioCache[studioDetailsId]) {
      console.log('Returning cached studio details');
      return of(this.studioCache[studioDetailsId]);
    }

    const url = `${this.studioDetailsUrl}?id=${studioDetailsId}`;
    return this.http.get<ApiResponse>(url, { headers: this.studioDetailskey }).pipe(
      tap(data => {
        this.studioCache[studioDetailsId] = data;
        console.log('Studio details fetched:', data);
      }),
      catchError(error => {
        console.error('Error fetching studio details:', error);
        return throwError(error);
      })
    );
  }

  /**
   * Sets the selected studio to be shared across components.
   * @param studio - The studio data to be set as the current selection.
   */
  setSelectedStudio(studio: UserType | undefined): void {
    this.selectedStudioSource.next(studio);
  }

  /**
   * Clears the currently selected studio.
   */
  clearSelectedStudio(): void {
    this.selectedStudioSource.next(undefined);
  }
}
