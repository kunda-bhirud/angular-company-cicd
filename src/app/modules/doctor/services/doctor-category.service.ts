import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { catchError, Observable, throwError } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class DoctorCategoryService {
  fetchDoctors() {
    throw new Error('Method not implemented.');
  }
  private url = "https://h4zqbwot9i.execute-api.us-east-1.amazonaws.com/devStage/getHospitalInfo/";
  private headers = new HttpHeaders({
    'x-api-key': '0fqD4FPlF452WHe9qnuQ9otc3X6D0ECrzIlK9Z40',
  });
  constructor(private http: HttpClient) { }
  getCategory(id:number): Observable<any> {
    return this.http.get<any>(this.url+id, { headers: this.headers }).pipe(
      catchError(error => {
        
        console.error('Error fetching doctors:', error);
        return throwError(error);
      })
    );
  }
} 
