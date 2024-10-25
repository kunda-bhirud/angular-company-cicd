import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable, of, throwError } from 'rxjs';
import { catchError, tap } from 'rxjs/operators';
import { BehaviorSubject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class GymService {
  private  gymUrl = "https://s5i1m616j0.execute-api.us-east-1.amazonaws.com/devStage/getPaintSpecialization";
  private headers = new HttpHeaders({
    'x-api-key': 'O0TpYAIuhI8Zp0w5SnG49ayXFnj6B1cqvA5VX3kd',
  });

  private gymInfoUrl = "https://93gx73sybe.execute-api.us-east-1.amazonaws.com/devStage/getPaintInfo?specialization_id=1";
  private gymInfoHeaders = new HttpHeaders({
    'x-api-key': 'KvqqlGETKg6yo3Q3nqAeX2bEllhGyZRu9ydni8kc',
  });
  
  private gymDetailsUrl = "https://4as64sgyv7.execute-api.us-east-1.amazonaws.com/devStage/getGymDetails?id=1";
  private gymDetailsHeaders = new HttpHeaders({
    'x-api-key': 'YmbDRF7YsF6DZzjBweDHS8UtBaFB2IEV2AqaUmYm',
  });

  private gymCache: { [key: string]: any } = {}; // Cache for gym details
 

  private selectedGymSource = new BehaviorSubject<any>(null);
  selectedGym$ = this.selectedGymSource.asObservable();

  constructor(private http: HttpClient) {}

  getGyms(): Observable<any> {
    return this.http.get<any>(this.gymUrl, { headers: this.headers }).pipe(
      tap((data: any) => console.log('Gym data:', data)),
      catchError(error => {
        console.error('Error fetching gyms:', error);
        return throwError(error);
      })
    );
  }

  getGymsBySpecialization(specializationId: number): Observable<any> {
    const url = `${this.gymInfoUrl}?specialization_id=${specializationId}`;
    return this.http.get<any>(url, { headers: this.gymInfoHeaders }).pipe(
      tap(data => {
        if (!data || data.length === 0) {
          console.log('No gyms found for the given specialization.');
        } else {
          console.log('Gyms by specialization:', data);
        }
      }),
      catchError(error => {
        console.error('Error fetching gyms by specialization:', error);
        return throwError(error);
      })
    );
  }

  getGymDetails(gymId: number): Observable<any> {
    if (this.gymCache[gymId]) {
      return of(this.gymCache[gymId]);
    }

    const url = `${this.gymDetailsUrl}?id=${gymId}`;
    return this.http.get<any>(url, { headers: this.gymDetailsHeaders }).pipe(
      tap(data => {
        this.gymCache[gymId] = data; // Cache the data
      }),
      catchError(error => {
        console.error('Error fetching gym details:', error);
        return throwError(error);
      })
    );
  }

  setSelectedGym(gym: any): void {
    this.selectedGymSource.next(gym);
  }

  clearSelectedGym(): void {
    this.selectedGymSource.next(null);
  }
  
}