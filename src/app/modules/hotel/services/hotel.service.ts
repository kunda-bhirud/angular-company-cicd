import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders, HttpParams } from '@angular/common/http';
import { BehaviorSubject, Observable, throwError } from 'rxjs';
import { catchError, tap } from 'rxjs/operators';

@Injectable({
  providedIn: 'root'
})
export class HotelService {
  selectedhotel$: any;
  getHotelBySpecialization(specializationId: number) {
    throw new Error('Method not implemented.'); // Placeholder for future implementation
  }

  // API endpoint URLs for hotel data
  private hotelUrl = "https://4as64sgyv7.execute-api.us-east-1.amazonaws.com/devStage/getHotelSpecialization";
  private hotelDetailsUrl = "https://4as64sgyv7.execute-api.us-east-1.amazonaws.com/devStage/getHotelDetails";
  private hotelApiUrl = 'https://4as64sgyv7.execute-api.us-east-1.amazonaws.com/devStage/getHotelInfo';
  
  // Default headers, including API key for authorization
  private headers = new HttpHeaders({
    'x-api-key': 'YmbDRF7YsF6DZzjBweDHS8UtBaFB2IEV2AqaUmYm'
  });

  constructor(private http: HttpClient) { }

  // Fetch list of hotel specializations
  getHotel(): Observable<any> {
    return this.http.get<any>(this.hotelUrl, { headers: this.headers }).pipe(
      tap((data: any) => {
        console.log('Hotel specialization data:', data);
      }),
      catchError(error => {
        console.error('Error fetching hotel specialization:', error);
        return throwError(error);
      })
    );
  }

  // Fetch detailed info about hotels based on specialization
  getHotelInfo(specializationId: number): Observable<any> {
    const params = new HttpParams().set('specialization_id', specializationId.toString());
    return this.http.get<any>(this.hotelApiUrl, { headers: this.headers, params }).pipe(
      tap((data: any) => {
        console.log('Hotel info:', data);
      }),
      catchError(error => {
        console.error('Error fetching hotel info:', error);
        return throwError(error);
      })
    );
  }

   // Fetch specific hotel details based on hotel ID
  getHotelDetails(hotelId: number): Observable<any> {
    const params = new HttpParams().set('id', hotelId.toString());
    return this.http.get<any>(this.hotelDetailsUrl, { headers: this.headers, params }).pipe(
      tap((data: any) => {
        console.log('Hotel details:', data);
      }),
      catchError(error => {
        console.error('Error fetching hotel details:', error);
        return throwError(error);
      })
    );
  }
  // BehaviorSubject to hold the selected hotel's data
private selectedHotelSource = new BehaviorSubject<any>(null);
selectedHotel$ = this.selectedHotelSource.asObservable();

// Method to update the selected hotel
setSelectedHotel(hotel: any): void {
    this.selectedHotelSource.next(hotel);
}

// Method to clear the selected hotel
clearSelectedHotel(): void {
    this.selectedHotelSource.next(null);
}

}
