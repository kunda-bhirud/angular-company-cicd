import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable, of, throwError } from 'rxjs';
import { catchError, tap,map } from 'rxjs/operators';
import { BehaviorSubject } from 'rxjs';

import { IPlywood, IPlywoodApiResponse } from '../plywood-interface';
/**
 * Service to manage paint-related data, including fetching paint specializations, paint details, and user selection.
 */
@Injectable({
  providedIn: 'root'
})

export class plywoodService {
  
  private plywoodsUrl = "https://er9u0t1ftg.execute-api.ap-south-1.amazonaws.com/devStage/getPlywoodSpecialization";
  private headers = new HttpHeaders({
    'x-api-key': 'jxK1bKBOYQLD4ZZn9B6i1mQl20BGhvQ3TBippZq6',
  });

  private karpenterInfoUrl = "https://er9u0t1ftg.execute-api.ap-south-1.amazonaws.com/devStage/getPlywoodInfo";
  private karpenterInfokey = new HttpHeaders({
    'x-api-key': 'jxK1bKBOYQLD4ZZn9B6i1mQl20BGhvQ3TBippZq6',
  });
  
  private plywoodDetailsUrl = "https://er9u0t1ftg.execute-api.ap-south-1.amazonaws.com/devStage/getPlywoodDetails";
  private plywoodDetailskey = new HttpHeaders({
    'x-api-key': 'jxK1bKBOYQLD4ZZn9B6i1mQl20BGhvQ3TBippZq6',
  });
  /** Cache for karpenter details */
  private karpenterCache: Record<string, IPlywoodApiResponse> = {}; 
  constructor(private http: HttpClient) {}
 
     /**
   * Fetches the list of plywood specializations.
   * @returns Observable<IPlywoodApiResponse> - The Plywood specializations data.
   */
  getPlywoods(): Observable<IPlywoodApiResponse> {
    return this.http.get<IPlywoodApiResponse>(this.plywoodsUrl, { headers: this.headers }).pipe(
      tap((data: IPlywoodApiResponse) => console.log('Karpenters data:', data)),
      catchError(error => {
        console.error('Error fetching karpenters:', error);
        return throwError(error);
      })
    );
  }

  /**  Method to fetch karpenter information by specialization and subspecialization IDs*/
getPlywoodBySpecialization(specialization_id: number): Observable<IPlywoodApiResponse> {

  const url = `${this.karpenterInfoUrl}?specialization_id=${specialization_id}`;

  return this.http.get<any>(url, { headers: this.karpenterInfokey }).pipe(

    map(response => {

      let body = response?.body ?? response;

      // AWS Lambda sometimes returns stringified JSON
      if (typeof body === 'string') {
        body = JSON.parse(body);
      }

      return {
        statusCode: response?.statusCode || 200,
        body: body
      } as IPlywoodApiResponse;

    }),

    tap(data => console.log('Plywood by specialization:', data)),

    catchError(error => {
      console.error('Error fetching plywood by specialization:', error);
      return throwError(() => error);
    })
  );
}
  
  /**  Method to fetch plywood details by ID */
  getPlywoodDetails(plywoodDetailsId: number): Observable<IPlywoodApiResponse> {
    /** Check if the details are already cached */
    if (this.karpenterCache[plywoodDetailsId]) {
      return of(this.karpenterCache[plywoodDetailsId]);
    }

    /**Form the URL with the plywoodDetailsId */
    const url = `${this.plywoodDetailsUrl}?id=${plywoodDetailsId}`; // Use query parameter
    return this.http.get<IPlywoodApiResponse>(url, { headers: this.plywoodDetailskey }).pipe(
      tap(data => {
        this.karpenterCache[plywoodDetailsId] = data; // Cache the data
      }),
      catchError(error => {
        console.error('Error fetching plywood details:', error);
        return throwError(error);
      })
    );
  }
 /**Other methods and HTTP logic as you've already implemented
?** BehaviorSubject to hold the selected plywood's data */
private selectedPlywoodSource = new BehaviorSubject<IPlywood | undefined>(undefined);
selectedPlywood$ = this.selectedPlywoodSource.asObservable();

/**Method to update the selected plywood */
setSelectedPlywood(plywood: IPlywood): void {
  this.selectedPlywoodSource.next(plywood);
}

/**Method to clear the selected plywood */
clearSelectedPlywood(): void {
  this.selectedPlywoodSource.next(undefined);
}

}
