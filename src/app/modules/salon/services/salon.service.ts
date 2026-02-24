import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable, catchError, throwError } from 'rxjs';
import { ISalon, ISalonApiResponse } from '../salon-interface';
/**
 * Service to manage salon-related data and API requests.
 */
@Injectable({
  providedIn: 'root'
})
export class SalonService {
  /** Base URL to fetch salon specializations */
  private url = "https://er9u0t1ftg.execute-api.ap-south-1.amazonaws.com/devStage/getSalonsSpecialization";
  /** HTTP headers for salon specialization API */
  private headers = new HttpHeaders({
    'x-api-key': 'jxK1bKBOYQLD4ZZn9B6i1mQl20BGhvQ3TBippZq6',
  });
  /** URL to fetch salon list by specialization */
  private salonslisturl = "https://er9u0t1ftg.execute-api.ap-south-1.amazonaws.com/devStage/getSalonsInfo";
  /** HTTP headers for salon list API */
  private salonslistkey = new HttpHeaders({
    'x-api-key': 'jxK1bKBOYQLD4ZZn9B6i1mQl20BGhvQ3TBippZq6',
  });
  /** URL to fetch salon details by ID */
  private salondetailsurl = "https://er9u0t1ftg.execute-api.ap-south-1.amazonaws.com/devStage/getSalonsDetails";
  /** HTTP headers for salon details API */
  private salondetailskay = new HttpHeaders({
    'x-api-key': 'jxK1bKBOYQLD4ZZn9B6i1mQl20BGhvQ3TBippZq6',
  });
  /**
   * Constructor to inject dependencies.
   * @param http - HttpClient for making HTTP requests.
   */
  constructor(private http: HttpClient) {}
  /**
   * Fetches salon specialization data by specialization ID.
   * @param specializationId - ID of the specialization to fetch.
   * @returns Observable of ISalonApiResponse containing specialization data.
   */
  getSalonSpecialization(specializationId: number): Observable<ISalonApiResponse> {
  return this.http.get<ISalonApiResponse>(
    this.salonslisturl,
    {
      headers: this.salonslistkey,
      params: {
        specialization_id: specializationId.toString()
      }
    }
  ).pipe(
    catchError(error => {
      console.error('Error fetching salon specialization:', error);
      return throwError(() => error);
    })
  );
}

  /**
   * Fetches salon details by salon ID.
   * @param Id - ID of the salon to fetch details for.
   * @returns Observable of ISalonApiResponse containing salon details.
   */
 getSalonDetails(id: number): Observable<ISalonApiResponse> {
  return this.http.get<ISalonApiResponse>(
    this.salondetailsurl,
    {
      headers: this.salondetailskay,
      params: {
        id: id.toString()
      }
    }
  ).pipe(
    catchError(error => {
      console.error('Error fetching salon details:', error);
      return throwError(() => error);
    })
  );
}
  /**
   * Fetches a list of all salon specializations.
   * @returns Observable of ISalonApiResponse containing all salon specializations.
   */
  getSalon(): Observable<ISalonApiResponse> {
    return this.http.get<ISalonApiResponse>(this.url, { headers: this.headers }).pipe(
      catchError(error => {
        console.error('Error fetching salon:', error);
        return throwError(error);
      })
    );
  }
  /** BehaviorSubject to manage the selected salon's services. */
  private selectedSalonSource = new BehaviorSubject<ISalon | undefined>(undefined);
  /** Observable to listen for changes to the selected salon's services. */
  selectedSalonServices$ = this.selectedSalonSource.asObservable();
  /**
   * Updates the selected salon's services.
   * @param salon - ISalon object representing the selected salon.
   */
  setSelectedSalonServices(salon: ISalon){
    this.selectedSalonSource.next(salon);
  }
  /**
   * Clears the currently selected salon's services.
   */
  clearSelectedSalonServices() {
    this.selectedSalonSource.next(undefined);
  }
}