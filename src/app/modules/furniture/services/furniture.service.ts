import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders, HttpParams } from '@angular/common/http';
import { Observable, throwError } from 'rxjs';
import { catchError, tap } from 'rxjs/operators';
import { BehaviorSubject } from 'rxjs';

import { UserType,ApiResponse } from '../furniture-interface';

@Injectable({
  providedIn: 'root'
})
export class FurnitureService {

  private homeFurnitureUrl = "https://l6wlnfrune.execute-api.us-east-1.amazonaws.com/devStage/getSanitarywareSpecialization";
  private listFurnitureDetailsUrl = "https://5dk7ovm7bg.execute-api.us-east-1.amazonaws.com/devStage/getFurnitureInfo?specialization_id=1";
  private furnitureInfoUrl = "https://2yu4qi48ah.execute-api.us-east-1.amazonaws.com/devStage/getSanitarywareInfo?specialization_id=1&sub_specialization_id=7";
  
  private homeHeaders = new HttpHeaders({
    'x-api-key': 'LDbb5nvJXJ4RnnoJ0thUxg4u6L66KUE6KRz1ulQ1'
  });

  private listHeaders = new HttpHeaders({
    'x-api-key': '8S6cQ9xCIh9DANuUvxv9AaJUJbVzoUFV2EKhuUJW'
  });

  private detailsHeaders = new HttpHeaders({
    'x-api-key': 'qs8IoVasmvnk4VJObFa10ZCe6T8Lv36JVGMiH630'
  });

  constructor(private http: HttpClient) { }

   /**
   * Fetches the list of furniture specializations.
   * @returns Observable<ApiResponse> The list of furniture specializations.
   */
  getFurnitureSpecialization(): Observable<ApiResponse> {
    return this.http.get<ApiResponse>(this.homeFurnitureUrl, { headers: this.homeHeaders }).pipe(
      tap((data) => {
        console.log('Furniture specialization data:', data);
      }),
      catchError(error => {
        console.error('Error fetching furniture specialization:', error);
        return throwError(error);
      })
    );
  }

   /**
   * Fetches details of a specific furniture item.
   * @param furnitureId The ID of the furniture item.
   * @returns Observable<ApiResponse> The details of the furniture item.
   */
  getFurnitureDetails(furnitureId: number): Observable<ApiResponse> {
    const params = new HttpParams().set('id', furnitureId.toString());
    return this.http.get<ApiResponse>(this.listFurnitureDetailsUrl, { headers: this.listHeaders, params }).pipe(
      tap((data) => {
        console.log('Furniture details:', data);
      }),
      catchError(error => {
        console.error('Error fetching furniture details:', error);
        return throwError(error);
      })
    );
  }

   /**
   * Fetches detailed information about a specific furniture item based on specialization and sub-specialization IDs.
   * @param specializationId The specialization ID of the furniture item.
   * @param subSpecializationId The sub-specialization ID of the furniture item.
   * @returns Observable<ApiResponse> The detailed information of the furniture item.
   */
  getFurnitureInfo(specializationId: number, subSpecializationId: number): Observable<ApiResponse> {
    const params = new HttpParams()
      .set('specialization_id', specializationId.toString())
      .set('sub_specialization_id', subSpecializationId.toString());
    return this.http.get<ApiResponse>(this.furnitureInfoUrl, { headers: this.detailsHeaders, params }).pipe(
      tap((data) => {
        console.log('Furniture info:', data);
      }),
      catchError(error => {
        console.error('Error fetching furniture info:', error);
        return throwError(error);
      })
    );
  }

  /**  BehaviorSubject to hold the selected trader's data */
  private selectedFurnitureSource = new BehaviorSubject<UserType| undefined>(undefined);
  selectedFurniture$ = this.selectedFurnitureSource.asObservable();

  /**  Method to update the selected trader */
  setSelectedFurniture(Furniture: UserType): void {
    this.selectedFurnitureSource.next(Furniture);
  }

 /** Clears the selected furniture item. */
  clearSelectedFurniture(): void {
    this.selectedFurnitureSource.next(undefined);
  }
}
