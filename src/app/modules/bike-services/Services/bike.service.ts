// import { Injectable } from '@angular/core';
// import { HttpClient, HttpHeaders } from '@angular/common/http';
// import { Observable, of, throwError } from 'rxjs';
// import { catchError, tap } from 'rxjs/operators';
// import { BehaviorSubject } from 'rxjs';

// @Injectable({
//   providedIn: 'root'
// })
// export class BikeService {
 
  
//   private bikeUrl = "https://4as64sgyv7.execute-api.us-east-1.amazonaws.com/devStage/getBikeServiceSpecialization?specialization_id";
//   private headers = new HttpHeaders({
//     'x-api-key': 'YmbDRF7YsF6DZzjBweDHS8UtBaFB2IEV2AqaUmYm',
//   });

//   private bikeInfoUrl = "https://4as64sgyv7.execute-api.us-east-1.amazonaws.com/devStage/getBikeServiceInfo?specialization_id=1";
//   private bikeInfokey = new HttpHeaders({
//     'x-api-key': 'YmbDRF7YsF6DZzjBweDHS8UtBaFB2IEV2AqaUmYm',
//   });
  
//   private bikeDetailsUrl = "https://4as64sgyv7.execute-api.us-east-1.amazonaws.com/devStage/getBikeServiceDetails?id=1";
//   private bikeDetailskey = new HttpHeaders({
//     'x-api-key': 'YmbDRF7YsF6DZzjBweDHS8UtBaFB2IEV2AqaUmYm',
//   });

//   private bikeCache: { [key: string]: any } = {}; // Cache for electrical details
//   selectedBike$: any;
//   constructor(private http: HttpClient) { }


//   getBike(): Observable<any> {
//     return this.http.get<any>(this.bikeUrl, { headers: this.headers }).pipe(
//       tap((data: any) => console.log('Bike data:', data)),
//       catchError(error => {
//         console.error('Error fetching paint:', error);
//         return throwError(error);
//       })
//     );
//   }


//   getBikeBySpecialization(specialization_id: number): Observable<any> {
//  const url = `${this.bikeInfoUrl}/${specialization_id}`; 
//   return this.http.get<any>(url, { headers: this.bikeInfokey }).pipe(
//     tap(data => {
//       if (!data || data.length === 0) {
//         console.log('No traders found for the given specialization.');
        
//       } else {
//         console.log('Traders by specialization:', data);
//       }
//     }),
//     catchError(error => {
//       console.error('Error fetching traders by specialization:', error);
//       return throwError(error);
//     })
//   );
// }
  
 

// getBikeDetails(bikeDetailsId: number): Observable<any> {
//   if (this.bikeCache[bikeDetailsId]) {
//   return of(this.bikeCache[bikeDetailsId]);
// }


// const url = `${this.bikeDetailsUrl}?id=${bikeDetailsId}`; // Use query parameter
// return this.http.get<any>(url, { headers: this.bikeDetailskey }).pipe(
//   tap(data => {
//     this.bikeCache[bikeDetailsId] = data; // Cache the data
//   }),
//   catchError(error => {
//     console.error('Error fetching trader details:', error);
//     return throwError(error);
//   })
// );
// }

// private selectedBikeSource = new BehaviorSubject<any>(null);
// selectedbike$ = this.selectedBikeSource.asObservable();


// setSelectedBike(Bike: any): void {
// this.selectedBikeSource.next(Bike);
// }


// clearSelectedTrader(): void {
// this.selectedBikeSource.next(null);
// }
// }


import { Injectable } from '@angular/core';
 import { HttpClient, HttpHeaders } from '@angular/common/http';
 import { Observable, of, throwError } from 'rxjs';
 import { catchError, tap } from 'rxjs/operators';
 import { BehaviorSubject } from 'rxjs';

 @Injectable({
   providedIn: 'root'
})
export class BikeService {

  private paintUrl = "https://4as64sgyv7.execute-api.us-east-1.amazonaws.com/devStage/getBikeServiceSpecialization?specialization_id";
  private headers = new HttpHeaders({
    'x-api-key': 'YmbDRF7YsF6DZzjBweDHS8UtBaFB2IEV2AqaUmYm',
  });

  private paintInfoUrl = "https://4as64sgyv7.execute-api.us-east-1.amazonaws.com/devStage/getBikeServiceInfo?specialization_id=1";
  private paintInfokey = new HttpHeaders({
    'x-api-key': 'YmbDRF7YsF6DZzjBweDHS8UtBaFB2IEV2AqaUmYm',
  });
  
  private paintDetailsUrl =  "https://4as64sgyv7.execute-api.us-east-1.amazonaws.com/devStage/getBikeServiceDetails?id=1";
  private paintDetailskey = new HttpHeaders({
    'x-api-key': 'YmbDRF7YsF6DZzjBweDHS8UtBaFB2IEV2AqaUmYm',
  });
  
 
  private paintCache: { [key: string]: any } = {}; // Cache for electrical details
  selectedPanint$: any;
  
  constructor(private http: HttpClient) {}
 
  getPaint(): Observable<any> {
    return this.http.get<any>(this.paintUrl, { headers: this.headers }).pipe(
      tap((data: any) => console.log('Paint data:', data)),
      catchError(error => {
        console.error('Error fetching paint:', error);
        return throwError(error);
      })
    );
  }


  getPaintBySpecialization(specialization_id: number): Observable<any> {
 const url = `${this.paintInfoUrl}/${specialization_id}`; 
  return this.http.get<any>(url, { headers: this.paintInfokey }).pipe(
    tap(data => {
      if (!data || data.length === 0) {
        console.log('No traders found for the given specialization.');
        
      } else {
        console.log('Traders by specialization:', data);
      }
    }),
    catchError(error => {
      console.error('Error fetching traders by specialization:', error);
      return throwError(error);
    })
  );
}
  
 

getPaintDetails(paintDetailsId: number): Observable<any> {
  if (this.paintCache[paintDetailsId]) {
  return of(this.paintCache[paintDetailsId]);
}


const url = `${this.paintDetailsUrl}?id=${paintDetailsId}`; // Use query parameter
return this.http.get<any>(url, { headers: this.paintDetailskey }).pipe(
  tap(data => {
    this.paintCache[paintDetailsId] = data; // Cache the data
  }),
  catchError(error => {
    console.error('Error fetching trader details:', error);
    return throwError(error);
  })
);
}

private selectedPaintSource = new BehaviorSubject<any>(null);
selectedPaint$ = this.selectedPaintSource.asObservable();


setSelectedPaint(paint: any): void {
this.selectedPaintSource.next(paint);
}


clearSelectedTrader(): void {
this.selectedPaintSource.next(null);
}
}






