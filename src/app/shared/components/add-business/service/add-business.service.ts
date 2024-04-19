import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { of } from 'rxjs';
import { Observable } from 'rxjs/internal/Observable';

@Injectable({
  providedIn: 'root'
})
export class AddBusinessService {


  constructor(private http: HttpClient) { }


  getMockServiceCategories(): Observable<any[]> {

    const mockServiceCategories = [
      { value: 'Hospital', viewValue: 'Hospital' },
      { value: 'Restaurant', viewValue: 'Restaurant' },
      { value: 'Beauty-Spa', viewValue: 'Beauty-Spa' },
      { value: 'Saloon', viewValue: 'Saloon' },
    ];
    return of(mockServiceCategories);
  }

  getMockSpecializationCategories(serviceCategory: string): Observable<any[]> {
    let mockSpecializations: any[] = [];
    switch (serviceCategory) {
      case 'Hospital':
        mockSpecializations = [
          { value: 'Ayurvedic', viewValue: 'Ayurvedic' },
          { value: 'Gynocologists', viewValue: 'Gynocologists' },
          { value: 'Pediatrics', viewValue: 'Pediatrics' },
          { value: 'Orthopedics', viewValue: 'Orthopedics' },
        ];
        break;

        case 'Restaurant':
        mockSpecializations = [
          { value: 'Maharashtrian', viewValue: 'Maharashtrian' },
          { value: 'Bangali', viewValue: 'Bangali' },
          { value: 'Banarsi', viewValue: 'Banarsi' },
        ];
       break;
      case 'Beauty-Spa':
        mockSpecializations = [
          { value: 'Parlour1', viewValue: 'Parlour1' },
          { value: 'Parlour2', viewValue: 'Parlour2' },
          { value: 'Parlour3', viewValue: 'Parlour3' },
        ];
       break;

      case 'Saloon':
        mockSpecializations = [
          { value: 'saloon1', viewValue: 'saloon1' },
          { value: 'saloon2', viewValue: 'saloon2' },
          { value: 'saloon3', viewValue: 'saloon3' },
        ];
       break;
      
    }
    return of(mockSpecializations);
  }

        // Step4

        getMockHospitalServices(): Observable<any[]> {

          const mockHospitalServices = [
            { value: 'Emergency room services', viewValue: 'Emergency room services' },
            { value: 'X-ray/radiology services', viewValue: 'X-ray/radiology services' },
            { value: 'Blood services', viewValue: 'Blood services' },
            { value: 'Laboratory services', viewValue: 'Laboratory services' },
          ];
          return of(mockHospitalServices);
        }

        getMockHospitalFacilities(): Observable<any[]> {

          const mockHospitalFacilities = [
            { value: 'Special Rooms', viewValue: 'Special Rooms' },
            { value: 'General Rooms', viewValue: 'General Rooms' },
            { value: 'xyz', viewValue: 'xyz' },
          ];
          return of(mockHospitalFacilities);
        }

        getMockHospitalTreatments(): Observable<any[]> {

          const mockHospitalTreatments = [
            { value: 'CancerTreatment', viewValue: 'Cancer Treatment' },
            { value: 'Tumour', viewValue: 'Tumour' },
            { value: 'xyz', viewValue: 'xyz' },
          ];
          return of(mockHospitalTreatments);
        }

        getMockAvailableSurgeries(): Observable<any[]> {

          const mockAvailableSurgeries = [
            { value: 'Cardiac', viewValue: 'Cardiac' },
            { value: 'Head and Neck', viewValue: 'Head and Neck' },
            { value: 'BreastSurgery', viewValue: 'BreastSurgery' },
          ];
          return of(mockAvailableSurgeries);
        }

      

}
