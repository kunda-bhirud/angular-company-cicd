import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders, HttpParams } from '@angular/common/http';
import { BehaviorSubject, Observable, throwError, of } from 'rxjs'; // Ensure 'of' is imported
import { catchError, tap } from 'rxjs/operators';
import { UserType, ApiResponse } from '../hotel-interface';

@Injectable({
  providedIn: 'root'
})
export class HotelService {
  updateSelectedHotel(hotelDetails: UserType[]) {
    throw new Error('Method not implemented.');
  }
  selectedhotel$!: ApiResponse;

  private hotelUrl = "https://4as64sgyv7.execute-api.us-east-1.amazonaws.com/devStage/getHotelSpecialization";
  private hotelApiUrl = 'https://4as64sgyv7.execute-api.us-east-1.amazonaws.com/devStage/getHotelInfo';
  private headers = new HttpHeaders({
    'x-api-key': 'YmbDRF7YsF6DZzjBweDHS8UtBaFB2IEV2AqaUmYm'
  });

  private hotelDetailsUrl = "https://4as64sgyv7.execute-api.us-east-1.amazonaws.com/devStage/getHotelDetails";
  private hotelDetailskey = new HttpHeaders({
    'x-api-key': 'YmbDRF7YsF6DZzjBweDHS8UtBaFB2IEV2AqaUmYm',
  });

  private hotelCache: { [key: string]: ApiResponse } = {}; 
  private selectedHotelSource = new BehaviorSubject<UserType | null>(null);
  selectedHotel$ = this.selectedHotelSource.asObservable();

  constructor(private http: HttpClient) {}

  getHotel(): Observable<ApiResponse> {
    return this.http.get<ApiResponse>(this.hotelUrl, { headers: this.headers }).pipe(
      tap((data: ApiResponse) => {
        console.log('Hotel specialization data:', data);
      }),
      catchError(error => {
        console.error('Error fetching hotel specialization:', error);
        return throwError(error);
      })
    );
  }

  getHotelInfo(specializationId: number): Observable<any> {
    const params = new HttpParams().set('specialization_id', specializationId.toString());
    return this.http.get<ApiResponse>(this.hotelApiUrl, { headers: this.headers, params }).pipe(
      tap((data: ApiResponse) => {
        console.log('Hotel info:', data);
      }),
      catchError(error => {
        console.error('Error fetching hotel info:', error);
        return throwError(error);
      })
    );
  }

  getHotelDetails(hotelDetailsId: number): Observable<ApiResponse> {
    if (this.hotelCache[hotelDetailsId]) {
      return of(this.hotelCache[hotelDetailsId]);
    }
  
    const url = `${this.hotelDetailsUrl}?id=${hotelDetailsId}`; // Corrected this line
    return this.http.get<ApiResponse>(url, { headers: this.hotelDetailskey }).pipe(
      tap(data => {
        this.hotelCache[hotelDetailsId] = data;
      }),
      catchError(error => {
        console.error('Error fetching hotel details:', error);
        return throwError(error);
      })
    );
  }
  

  setSelectedHotel(hotel: UserType): void {
    this.selectedHotelSource.next(hotel);   
  }

  clearSelectedHotel(): void {
    this.selectedHotelSource.next(null);
  }
}