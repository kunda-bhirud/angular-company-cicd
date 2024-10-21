import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable, of, throwError } from 'rxjs';
import { catchError, tap } from 'rxjs/operators';
import { BehaviorSubject } from 'rxjs';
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

  private hospitalDetailsCache: { [key: number]: any } = {};

  constructor(private http: HttpClient) { }
  
  getDoctors(): Observable<any> {
    return this.http.get<any>(this.doctorsUrl, { headers: this.headers }).pipe(
      tap((data: any) => {
        console.log('Doctors data:', data); 
      }),
      catchError(error => {
        console.error('Error fetching doctors:', error);
        return throwError(error);
      })
    );
  }
  
  getDoctorsBySpecialization(specializationId: number): Observable<any> {
    const url = `${this.hospitalUrl}${specializationId}`;
    return this.http.get<any>(url, { headers: this.hospitalkey }).pipe(
      tap(data => console.log('Doctors by specialization:', data)), // Log the response
      catchError(error => {
        console.error('Error fetching doctors by specialization:', error);
        return throwError(error);
      })
    );
  }
  
  getHospitalDetails(hospitalDetailsId: number): Observable<any> {
    // Check if the details are already cached
    if (this.hospitalDetailsCache[hospitalDetailsId]) {
      return of(this.hospitalDetailsCache[hospitalDetailsId]);
    }

    // If not cached, make the HTTP request
    const url = `${this.hospitalDetailsUrl}${hospitalDetailsId}`;
    return this.http.get<any>(url, { headers: this.hospitalDetailskey }).pipe(
      tap(data => {
        this.hospitalDetailsCache[hospitalDetailsId] = data; // Cache the data
      }),
      catchError(error => {
        console.error('Error fetching hospital details:', error);
        return throwError(error);
      })
    );
  }
  
  // New method to get more doctors for pagination
  getMoreDoctors(startIndex: number, limit: number): Observable<any> {
    const url = `${this.doctorsUrl}?start=${startIndex}&limit=${limit}`;
    return this.http.get<any>(url, { headers: this.headers }).pipe(
      tap(data => console.log('More doctors data:', data)),
      catchError(error => {
        console.error('Error fetching more doctors:', error);
        return throwError(error);
      })
    );
  }
  // Other methods and HTTP logic as you've already implemented

  // BehaviorSubject to hold the selected DoctorS's data
  private selectedDoctorSource = new BehaviorSubject<any>(null);
  selectedDoctor$ = this.selectedDoctorSource.asObservable();

  // Method to update the selected Doctor
  setSelectedDoctor(Doctor: any): void {
    this.selectedDoctorSource.next(Doctor);
  }

  // Method to clear the selected Doctor
  clearSelectedDoctor(): void {
    this.selectedDoctorSource.next(null);
  }
}
