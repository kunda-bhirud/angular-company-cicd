import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable, of, throwError } from 'rxjs';
import { catchError } from 'rxjs/operators';
@Injectable({
  providedIn: 'root'
})
export class DoctorsService {
  private doctorsUrl = "https://jjpty5y8f3.execute-api.us-east-1.amazonaws.com/devStage/getSpecialization";
  private headers = new HttpHeaders({
    'x-api-key': 'xzHachJqBw1QfLqjanC8eGvAagry8vW8G2CHmCcd',
  });
  private hospitalUrl =  "https://7an35j28de.execute-api.us-east-1.amazonaws.com/devStage/getHospitalInfo?Specialization_id=";
  private hospitalkey = new HttpHeaders({
    'x-api-key':'Qu26keZtFV5Denwn7olEu2seDjGwxHW623tBa1tW',
  });
  private hospitalDetailsUrl =  "https://z6ejcqi447.execute-api.us-east-1.amazonaws.com/getStage/getHospitalDetails?id=";
  private hospitalDetailskey = new HttpHeaders({
    'x-api-key':'LPMK7J9vJEayoh8R36QYP9x5JcMFwuuh90F1VJB6',
  });
  constructor(private http: HttpClient) { }
  getDoctors(): Observable<any> {
    return this.http.get<any>(this.doctorsUrl, { headers: this.headers }).pipe(
      catchError(error => {
        console.error('Error fetching doctors:', error);
        return throwError(error);
      })
    );
  }
  getDoctorsBySpecialization(specializationId: number): Observable<any> {
    const url = `${this.hospitalUrl}${specializationId}`;
    return this.http.get<any>(url, { headers: this.hospitalkey }).pipe(
      catchError(error => {
        console.error('Error fetching doctors by specialization:', error);
        return throwError(error);
      })
    );
  }
  getDoctorDetails(): Observable<any> {
    // Simulate fetching data from backend
    return of({
      openingTime: '1 PM',
      closingTime: '3 PM',
      // Include other dummy data here
    });
  }
  getHospitalDetails(hospitalDetailsId: number): Observable<any> {
    // console.log(hospitalDetailsId);
    const url = `${this.hospitalDetailsUrl}${hospitalDetailsId}`;
    return this.http.get<any>(url, { headers: this.hospitalDetailskey }).pipe(
      catchError(error => {
        console.error('Error fetching hospital details:', error);
        return throwError(error);
      })
    );
  }
}