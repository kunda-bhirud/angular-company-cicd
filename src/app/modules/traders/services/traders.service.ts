import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable, of, throwError } from 'rxjs';
import { catchError, tap } from 'rxjs/operators';
import { BehaviorSubject } from 'rxjs';

import { ITraders, ITradApiResponse } from '../traders.interface';

/**
 * Service to manage paint-related data, including fetching paint specializations, paint details, and user selection.
 */
@Injectable({
  providedIn: 'root'
})
export class TradersService {

  private tradersUrl = "https://ul3bltm4j4.execute-api.us-east-1.amazonaws.com/devStage/getTraderSpecialization";
  private headers = new HttpHeaders({
    'x-api-key': '6bC4PCABHl8mUMPsoSG74mGH5Vkh4nS4A23ggUw7',
  });

  private traderInfoUrl = "https://h9uwors8e4.execute-api.us-east-1.amazonaws.com/devStage/getTraderInfo?specialization_id=1";
  private traderInfokey = new HttpHeaders({
    'x-api-key': 'Mx4K99h7fk8Ld9jBM3kNY6AU0PuNpjNy1TM4ieBC',
  });
  private traderDetailsUrl = "https://rafsjw26zg.execute-api.us-east-1.amazonaws.com/devStage/getTraderDetails?id=1";
  private traderDetailskey = new HttpHeaders({
    'x-api-key': 'USPQ73Uv904Dwcsota3pg39Nmk2Fl6D05nO7eZYR',
  });

  /** Cache for traders details */
  private tradersCache: { [key: string]: ITradApiResponse } = {}; 
  constructor(private http: HttpClient) {}
  
  /**
   * Fetches the list of paint specializations.
   * @returns Observable<PaintApiResponse> - The paint specializations data.
   */
  getTraders(): Observable<ITradApiResponse> {
    return this.http.get<ITradApiResponse>(this.tradersUrl, { headers: this.headers }).pipe(
      tap((data: ITradApiResponse) => console.log('Traders data:', data)),
      catchError(error => {
        console.error('Error fetching traders:', error);
        return throwError(error);
      })
    );
  }

/**  Method to fetch trader information by specialization and subspecialization IDs*/
getTradersBySpecialization(specialization_id: number): Observable<ITradApiResponse> {
  const url = `${this.traderInfoUrl}/${specialization_id}`; // Ensure slash between base URL and ID
  return this.http.get<ITradApiResponse>(url, { headers: this.traderInfokey }).pipe(
    tap(data => {
      if (!data || data.body.length === 0) {
        console.log('No traders found for the given specialization.');
        // Handle no data scenario here
      } else {
        console.log('Traders by specialization:', data);
      }
    }),
    catchError(error => {
      console.error('Error fetching traders by specialization:', error);
      return throwError(error);
    })
  );
}

  /**Method to fetch trader details by ID */
  getTraderDetails(traderDetailsId: number): Observable<ITradApiResponse> {
      if (this.tradersCache[traderDetailsId]) {
      return of(this.tradersCache[traderDetailsId]);
    }

    /**Form the URL with the traderDetailsId */
    const url = `${this.traderDetailsUrl}?id=${traderDetailsId}`; // Use query parameter
    return this.http.get<ITradApiResponse>(url, { headers: this.traderDetailskey }).pipe(
      tap(data => {
        this.tradersCache[traderDetailsId] = data; // Cache the data
      }),
      catchError(error => {
        console.error('Error fetching trader details:', error);
        return throwError(error);
      })
    );
  }


  /**BehaviorSubject to hold the selected trader's data */
  private selectedTraderSource = new BehaviorSubject<ITraders | undefined>(undefined);
  selectedTrader$ = this.selectedTraderSource.asObservable();

  /**Method to update the selected trader */
  setSelectedTrader(trader: ITraders): void {
    this.selectedTraderSource.next(trader);
  }

  /**Method to clear the selected trader */ 
  clearSelectedTrader(): void {
    this.selectedTraderSource.next(undefined);
  }
}
