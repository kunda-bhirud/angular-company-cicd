import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { of, throwError } from 'rxjs';
import { catchError, tap } from 'rxjs/operators';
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
  private baseurl = "https://x5hi1m4jya.execute-api.us-east-1.amazonaws.com/devStage/getBeautySpaSpecialization";
  private headers = new HttpHeaders({
    'x-api-key': 'PyN8XQNOnN31y1fIPNjo3aWLfsKKiBUf1a5hnA0U',
  });

  private beautyspalisturl = "https://m4bpe99k56.execute-api.us-east-1.amazonaws.com/devStage/getBeautySpaInfo?specialization_id=1";
  private beautyspalistkey = new HttpHeaders({
    'x-api-key': 'J56Cib77rB9kfDgNO53ws86L3YISlocv2TtHQKck',
  });

  private beautyspadetailsurl = "https://c1pfhhq9yl.execute-api.us-east-1.amazonaws.com/devStage/getBeautySpaDetails?id=1";
  private beautyspadetailskey = new HttpHeaders({
    'x-api-key': 'DfoX1qXmiL8onJdG3N7LM2Cf8m5tVj3uaG9UkocT',
  });

  private beautyspaCache: { [key: string]: IBeautyApiResponse } = {};

  constructor(private http: HttpClient) { }

  getBeautySpaData(categoryId: number): Observable<IBeautyApiResponse> {
    return this.http.get<IBeautyApiResponse>(this.baseurl, { headers: this.headers }).pipe(
      tap((data: IBeautyApiResponse) => {
        console.log('Beauty spa data:', data);
      }),
      catchError(error => {
        console.error('Error fetching beautyspa data:', error);
        return throwError(error);
      })
    );
  }

  getBeautyspaSpecialization(specializationId: number): Observable<IBeautyApiResponse> {
    const url = `${this.beautyspalisturl}/${specializationId}`;
    return this.http.get<IBeautyApiResponse>(url, { headers: this.beautyspalistkey }).pipe(
      tap(data => {
        if (!data || data.body.length === 0) {
          console.log('No beautyspa found for the given specialization.');

        } else {
          console.log('beautyspa by specialization:', data);
        }
      }),
      catchError(error => {
        console.error('Error fetching  by specialization:', error);
        return throwError(error);
      })
    );
  }

  getBeautyspaDetails(parlourId: number): Observable<IBeautyApiResponse> {
    if (this.beautyspaCache[parlourId]) {
      return of(this.beautyspaCache[parlourId]);
    }

    const url = `${this.beautyspadetailsurl}?id=${parlourId}`;
    return this.http.get<IBeautyApiResponse>(url, { headers: this.beautyspadetailskey }).pipe(
      tap(data => {
        this.beautyspaCache[parlourId] = data;
      }),


      catchError(error => {
        console.error('Error fetching beautyspa details:', error);
        return throwError(error);
      })
    );
  }
  private selectedBeautyspaSubject = new BehaviorSubject<IBeautySpa | undefined>(undefined);
  selectedBeautyspa$: Observable<IBeautySpa | undefined> = this.selectedBeautyspaSubject.asObservable();


  setSelectedBeautyspa(parlour: IBeautySpa) {
    this.selectedBeautyspaSubject.next(parlour);
  }


  clearSelectedBeautyspa() {
    this.selectedBeautyspaSubject.next(undefined);
  }
}


