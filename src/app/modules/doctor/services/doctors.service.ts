
// doctors.service.ts
import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable, throwError } from 'rxjs';
import { catchError } from 'rxjs/operators';

@Injectable({
  providedIn: 'root'
})
export class DoctorsService {
  private doctorsUrl = "https://jjpty5y8f3.execute-api.us-east-1.amazonaws.com/devStage/getSpecialization";
  private headers = new HttpHeaders({
    'x-api-key': 'xzHachJqBw1QfLqjanC8eGvAagry8vW8G2CHmCcd',
  });

  private hospitalUrl =  "https://7an35j28de.execute-api.us-east-1.amazonaws.com/devStage/getHospitalInfo?Specialization_id=1";
  private hospitalkey = new HttpHeaders({
    'x-api-key':'Qu26keZtFV5Denwn7olEu2seDjGwxHW623tBa1tW',
    
  })
  SpecializationList: any;

  constructor(private http: HttpClient) { }

  getDoctors(): Observable<any> {
    return this.http.get<any>(this.doctorsUrl, { headers: this.headers }).pipe(
      catchError(error => {
        console.error('Error fetching doctors:', error);
        return throwError(error);
      })
    );
  }
  getDoctorsBySpecialization(specializationId: number): Observable<any[]> {
    console.log(specializationId);
    const url = `${this.hospitalUrl}`; 
    return this.http.get<any[]>(url, { headers: this.hospitalkey}).pipe(
      catchError(error => {
        console.error('Error fetching doctors by specialization:', error);
        return throwError(error);
      })
    );
  } 
}