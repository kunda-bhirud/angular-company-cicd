import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable, throwError } from 'rxjs';
import { catchError, tap } from 'rxjs/operators';
import { ISteel,IStainlessSteelApiResponse } from '../stainless-steel-interface';

/**
 * Service to handle stainless steel-related data interactions.
 */
@Injectable({
  providedIn: 'root'
})
export class StainlessSteelService {

  // Endpoint URLs for stainless steel data
  private stainlessSteelUrl = "https://lji2vdg8e9.execute-api.us-east-1.amazonaws.com/devStage/getStainlessSteelSpecialization";
  private headers = new HttpHeaders({ 'x-api-key': 'WBesb1Hvuc75P7XjdwLbp14N7gHcJq1A7tA9Cfs7' });

  private stainlessSteelInfoUrl = "https://vbrwhsq95i.execute-api.us-east-1.amazonaws.com/devStage/getStainlessSteelInfo?specialization_id=";
  private stainlessSteelInfokey = new HttpHeaders({ 'x-api-key': 'BycqzNlCO5a8INGrzTQLY9q8r3uCE9uu9oiB60Jz' });

  private stainlessSteelDetailsUrl = "https://qlrthbfr6f.execute-api.us-east-1.amazonaws.com/devStage/getStainlessSteelDetails?id=";
  private stainlessSteelDetailskey = new HttpHeaders({ 'x-api-key': '2mo7kEgXzJ4IPgYVvUEzf2RXhYfUAuGh5DPOeEXc' });

  private stainlessSteelCache: { [key: string]: IStainlessSteelApiResponse } = {}; // Cache for stainless steel details

  // Observables to manage the selected stainless steel item
  selectedSteelSource = new BehaviorSubject<ISteel | undefined>(undefined);
  selectedSteel$: Observable<ISteel | undefined>;

  constructor(private http: HttpClient) {
    this.selectedSteel$ = this.selectedSteelSource.asObservable();
  }

  /**
   * Fetches the list of stainless steel services.
   * @returns Observable<ApiResponse> - Observable of the API response.
   */
  getStainlessSteels(): Observable<IStainlessSteelApiResponse> {
    return this.http.get<IStainlessSteelApiResponse>(this.stainlessSteelUrl, { headers: this.headers }).pipe(
      tap((data: IStainlessSteelApiResponse) => console.log('Stainless steel data:', data)),
      catchError(error => {
        console.error('Error fetching stainless steel services:', error);
        return throwError(error);
      })
    );
  }

  /**
   * Fetches stainless steel information based on a given specialization ID.
   * @param specialization_id - The ID of the stainless steel specialization.
   * @returns Observable<ApiResponse> - Observable of the stainless steel information.
   */
  getStainlessSteelBySpecialization(specialization_id: number): Observable<IStainlessSteelApiResponse> {
    const url = `${this.stainlessSteelInfoUrl}${specialization_id}`;
    return this.http.get<IStainlessSteelApiResponse>(url, { headers: this.stainlessSteelInfokey }).pipe(
      tap((data: IStainlessSteelApiResponse) => console.log('Stainless steel info:', data)),
      catchError(error => {
        console.error('Error fetching stainless steel information:', error);
        return throwError(error);
      })
    );
  }

  /**
   * Fetches detailed stainless steel data based on a given ID.
   * @param id - The ID for the detailed stainless steel entry.
   * @returns Observable<ApiResponse> - Observable of the stainless steel details.
   */
  getStainlessSteelDetails(id: number): Observable<IStainlessSteelApiResponse> {
    const url = `${this.stainlessSteelDetailsUrl}${id}`;
    return this.http.get<IStainlessSteelApiResponse>(url, { headers: this.stainlessSteelDetailskey }).pipe(
      tap((data: IStainlessSteelApiResponse) => console.log('Stainless steel details:', data)),
      catchError(error => {
        console.error('Error fetching stainless steel details:', error);
        return throwError(error);
      })
    );
  }

  // BehaviorSubject to manage selected stainless steel item
  private selectedStainlessSteelSource = new BehaviorSubject<ISteel | undefined>(undefined);
  selectedStainlessSteel$: Observable<ISteel | undefined> = this.selectedStainlessSteelSource.asObservable();

  /**
   * Sets the selected stainless steel item.
   * @param stainlessSteel - The selected stainless steel item.
   */
  setSelectedStainlessSteel(stainlessSteel: ISteel) {
    this.selectedStainlessSteelSource.next(stainlessSteel);
  }

  /**
   * Clears the selected stainless steel item.
   */
  clearSelectedStainlessSteel() {
    this.selectedStainlessSteelSource.next(undefined);
  }
}
