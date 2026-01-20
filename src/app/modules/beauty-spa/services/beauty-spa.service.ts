import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { of, throwError } from 'rxjs';
import {map, catchError, tap } from 'rxjs/operators';
import { BehaviorSubject, Observable } from 'rxjs';

import { IBeautySpa, IBeautyApiResponse } from '../beauty-spa.interface';

/**
* Beauty spa Service provides methods to fetch and manage beauty spa data
* from an external API. It also manages selected beauty spa information 
* via a BehaviorSubject.
*/
@Injectable({
  providedIn: 'root'
})
export class BeautySpaService {
  private baseurl = "https://er9u0t1ftg.execute-api.ap-south-1.amazonaws.com/devStage/getBeautySpaSpecialization";
  private headers = new HttpHeaders({
    'x-api-key': 'jxK1bKBOYQLD4ZZn9B6i1mQl20BGhvQ3TBippZq6',
  });

  private beautyspalisturl = "https://er9u0t1ftg.execute-api.ap-south-1.amazonaws.com/devStage/getBeautySpaInfo";
  private beautyspalistkey = new HttpHeaders({
    'x-api-key': 'jxK1bKBOYQLD4ZZn9B6i1mQl20BGhvQ3TBippZq6',
  });

  private beautyspadetailsurl = "https://er9u0t1ftg.execute-api.ap-south-1.amazonaws.com/devStage/getBeautySpaDetails";
  private beautyspadetailskey = new HttpHeaders({
    'x-api-key': 'jxK1bKBOYQLD4ZZn9B6i1mQl20BGhvQ3TBippZq6',
  });
private beautyspaCache: Record<number, IBeautyApiResponse> = {};

  constructor(private http: HttpClient) {}

  getBeautySpaData(categoryId: number): Observable<IBeautyApiResponse> {

  // ✅ 1. RETURN CACHED DATA (NO SPINNER)
  if (this.beautyspaCache[categoryId]) {
    return of(this.beautyspaCache[categoryId]);
  }

  // ✅ 2. API CALL ONLY FIRST TIME
  return this.http.get<IBeautyApiResponse>(this.baseurl, { headers: this.headers }).pipe(
    tap((data) => {
      console.log('Beauty spa data:', data);

      // ✅ 3. SAVE TO CACHE
      this.beautyspaCache[categoryId] = data;
    }),
    catchError((error) => {
      console.error('Error fetching beautyspa data:', error);
      return throwError(() => error);
    })
  );
}

getBeautyspaSpecialization(specializationId: number): Observable<any[]> {
  return this.http.get<any>(this.beautyspalisturl, {
    headers: this.beautyspalistkey,
    params: { specialization_id: specializationId }  // <-- FIXED
  }).pipe(
    map((response) => {
      console.log("API RESPONSE:", response);

      if (response?.statusCode === 200 && response.body?.data) {
        return response.body.data;
      }
      return [];
    }),
    catchError((error) => {
      console.error("Error fetching beautyspa by specialization:", error);
      return of([]);
    })
  );
}  
getBeautyspaDetails(id: number): Observable<IBeautyApiResponse> {
  // Ensure 'id' is only appended once
  const url = `${this.beautyspadetailsurl}?id=${encodeURIComponent(id)}`;

  const headers = new HttpHeaders({ 'x-api-key': 'jxK1bKBOYQLD4ZZn9B6i1mQl20BGhvQ3TBippZq6' });

  return this.http.get<IBeautyApiResponse>(url, { headers }).pipe(
    tap((data) => {
      // Cache the response
      this.beautyspaCache[id] = data;
    }),
    catchError((error) => {
      console.error('Error fetching beautyspa details:', error);
      return throwError(() => error);
    })
  );
}

  // Reactive selected beautyspa
  private selectedBeautyspaSubject = new BehaviorSubject<IBeautySpa | undefined>(undefined);
  selectedBeautyspa$ = this.selectedBeautyspaSubject.asObservable();

  setSelectedBeautyspa(parlour: IBeautySpa) {
    this.selectedBeautyspaSubject.next(parlour);
  }

  clearSelectedBeautyspa() {
    this.selectedBeautyspaSubject.next(undefined);
  }
} 