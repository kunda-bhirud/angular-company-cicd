import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable, of, throwError } from 'rxjs';
import { catchError, tap } from 'rxjs/operators';
import { BehaviorSubject } from 'rxjs';

import { UserType,ApiResponse } from '../doctor-interface';

@Injectable({
  providedIn: 'root'
})
export class DoctorsService {
  
  private doctorsUrl = "https://jjpty5y8f3.execute-api.us-east-1.amazonaws.com/devStage/getSpecialization";
  private headers = new HttpHeaders({
    'x-api-key': 'xzHachJqBw1QfLqjanC8eGvAagry8vW8G2CHmCcd',
  });

  private hospitalUrl = "https://7an35j28de.execute-api.us-east-1.amazonaws.com/devStage/getHospitalInfo?Specialization_id=";
  private hospitalkey = new HttpHeaders({
    'x-api-key': 'Qu26keZtFV5Denwn7olEu2seDjGwxHW623tBa1tW',
  });

  private hospitalDetailsUrl = "https://z6ejcqi447.execute-api.us-east-1.amazonaws.com/devStage/getHospitalDetails?id=";
  private hospitalDetailskey = new HttpHeaders({
    'x-api-key': 'J84A8nxPTM7KDvLl5vHuwfKFfwBN7R11G7Nlt570',
  });

  private hospitalDetailsCache: { [key: number]: ApiResponse } = {};

  constructor(private http: HttpClient) { }
  
   /**
   * Fetches a list of doctors specialization from the API.
   * 
   * @returns An Observable of the API response containing doctor specialization data.
   */
  getDoctors(): Observable<ApiResponse> {
    return this.http.get<ApiResponse>(this.doctorsUrl, { headers: this.headers }).pipe(
      tap((data: ApiResponse) => {
        console.log('Doctors data:', data); 
      }),
      catchError(error => {
        console.error('Error fetching doctors:', error);
        return throwError(error);
      })
    );
  }
  
    /**
   * Fetches doctors by specialization ID.
   * 
   * @param specializationId - The ID of the specialization to filter doctors.
   * @returns An Observable of the API response containing doctors data.
   */
  getDoctorsBySpecialization(specializationId: number): Observable<ApiResponse> {
    const url = `${this.hospitalUrl}${specializationId}`;
    return this.http.get<ApiResponse>(url, { headers: this.hospitalkey }).pipe(
      tap(data => console.log('Doctors by specialization:', data)), // Log the response
      catchError(error => {
        console.error('Error fetching doctors by specialization:', error);
        return throwError(error);
      })
    );
  }
  
  
   /**
   * Fetches detailed information about a hospital by its ID.
   * 
   * @param hospitalDetailsId - The unique identifier for the hospital.
   * @returns An Observable of the API response containing hospital details.
   */
  getHospitalDetails(hospitalDetailsId: number): Observable<ApiResponse> {
    // Check if the details are already cached
    if (this.hospitalDetailsCache[hospitalDetailsId]) {
      return of(this.hospitalDetailsCache[hospitalDetailsId]);
    }

    // If not cached, make the HTTP request
    const url = `${this.hospitalDetailsUrl}${hospitalDetailsId}`;
    return this.http.get<ApiResponse>(url, { headers: this.hospitalDetailskey }).pipe(
      tap(data => {
        this.hospitalDetailsCache[hospitalDetailsId] = data; // Cache the data
      }),
      catchError(error => {
        console.error('Error fetching hospital details:', error);
        return throwError(error);
      })
    );
  }
  
    /**
   * Fetches a paginated list of doctors.
   * 
   * @param startIndex - The starting index for pagination.
   * @param limit - The number of records to fetch.
   * @returns An Observable of the API response containing paginated doctors data.
   */
  getMoreDoctors(startIndex: number, limit: number): Observable<ApiResponse> {
    const url = `${this.doctorsUrl}?start=${startIndex}&limit=${limit}`;
    return this.http.get<ApiResponse>(url, { headers: this.headers }).pipe(
      tap(data => console.log('More doctors data:', data)),
      catchError(error => {
        console.error('Error fetching more doctors:', error);
        return throwError(error);
      })
    );
  }
 

   /** BehaviorSubject to hold the selected doctor's data */
  private selectedDoctorSource = new BehaviorSubject<UserType | undefined>(undefined);
  selectedDoctor$ = this.selectedDoctorSource.asObservable();

 
  /**
   * Updates the selected doctor in the BehaviorSubject.
   * 
   * @param doctor - The doctor object to set as selected.
   */
  setSelectedDoctor(Doctor: UserType): void {
    this.selectedDoctorSource.next(Doctor);
  }

  /** Clears the selected doctor from the BehaviorSubject. */
  clearSelectedDoctor(): void {
    this.selectedDoctorSource.next(undefined);
  }
}
