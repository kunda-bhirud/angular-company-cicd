import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable, of, throwError } from 'rxjs';
import { catchError, tap } from 'rxjs/operators';
import { BehaviorSubject } from 'rxjs';
import { GlodShopApiResponse,GoldshopUserType } from '../goldshop-interface';
@Injectable({
  providedIn: 'root'
})
export class GoldshopService {
  getGoldShopByCategory(categoryId: number) {
    throw new Error('Method not implemented.');
  }
  
  private goldshopsUrl = "https://q601powj2g.execute-api.us-east-1.amazonaws.com/devStage/getGoldshopSpecialization";
  private headers = new HttpHeaders({
    'x-api-key': 'B1CSCFAAgo14yXRjWc7fj88MdIK3QtU8jWIonuJ7',
  });
  private goldshopInfoUrl = "https://4as64sgyv7.execute-api.us-east-1.amazonaws.com/devStage/getGoldshopInfo?specialization_id=5";
  private goldshopInfokey = new HttpHeaders({
    'x-api-key': 'YmbDRF7YsF6DZzjBweDHS8UtBaFB2IEV2AqaUmYm',
  });
  
  private goldshopDetailsUrl = "https://4as64sgyv7.execute-api.us-east-1.amazonaws.com/devStage/getGoldshopDetails?id=3";
  private goldshopDetailskey = new HttpHeaders({
    'x-api-key': 'YmbDRF7YsF6DZzjBweDHS8UtBaFB2IEV2AqaUmYm',
  });
  private goldshopCache: { [key: string]: any } = {}; // Cache for goldshop details
  
  constructor(private http: HttpClient) {}
 
  getGoldshops(): Observable<GlodShopApiResponse> {
    return this.http.get<any>(this.goldshopsUrl, { headers: this.headers }).pipe(
      tap((data: any) => console.log('Goldshops data:', data)),
      catchError(error => {
        console.error('Error fetching goldshops:', error);
        return throwError(error);
      })
    );
  }

  
 // Method to fetch goldshop information by specialization and subspecialization IDs
getGoldshopsBySpecialization(specialization_id: number): Observable<GlodShopApiResponse> {
  const url = `${this.goldshopInfoUrl}/${specialization_id}`; // Ensure slash between base URL and ID
  return this.http.get<GlodShopApiResponse>(url, { headers: this.goldshopInfokey }).pipe(
    tap(data => {
      if (!data || data.length === 0) {
        console.log('No goldshops found for the given specialization.');
        // Handle no data scenario here
      } else {
        console.log('Goldshops by specialization:', data);
      }
    }),
    catchError(error => {
      console.error('Error fetching goldshops by specialization:', error);
      return throwError(error);
    })
  );
}

 

// Method to fetch goldshop details by ID
getGoldshopDetails(goldshopDetailsId: number): Observable<GlodShopApiResponse> {
  // Check if the details are already cached
  if (this.goldshopCache[goldshopDetailsId]) {
    return of(this.goldshopCache[goldshopDetailsId]);
  }

  // Form the URL with the goldshopDetailsId
  const url = `${this.goldshopDetailsUrl}?id=${goldshopDetailsId}`; // Use query parameter
  return this.http.get<GlodShopApiResponse>(url, { headers: this.goldshopDetailskey }).pipe(
    tap(data => {
      this.goldshopCache[goldshopDetailsId] = data; // Cache the data
    }),
    catchError(error => {
      console.error('Error fetching goldshop details:', error);
      return throwError(error);
    })
  );
}

  // BehaviorSubject to hold the selected goldshop's data
  private selectedGoldshopSource = new BehaviorSubject<GoldshopUserType | undefined>(undefined);
  selectedGoldshop$ = this.selectedGoldshopSource.asObservable();

  // Method to update the selected goldshop
  setSelectedGoldshop(goldshop: GoldshopUserType) {
    this.selectedGoldshopSource.next(goldshop);
  }

  // Method to clear the selected goldshop
  clearSelectedGoldshop() {
    this.selectedGoldshopSource.next(undefined);
  }

}
