import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable, of, throwError } from 'rxjs';
import { catchError, map, tap } from 'rxjs/operators';

interface SpecializationResponse {
  specializationId: number;
  // Add other properties if needed
}

interface RestaurantInfo {
  restaurant_name: string;
  image1: string;
  image2: string;
  image3: string;
  address: string;
  speciality1: string;
  speciality2: string;
  speciality3: string;
  latitude: number;
  longitude: number;
  opening_time: string;
  closing_time: string;
  closing_day: string;
  contact_number1: string;
  contact_number2: string;
  whatsapp_number: string;
  Specialization_id: number;
  seating_type?: any[]; 
  experience?: number;  
}



@Injectable({
  providedIn: 'root'
})
export class RestaurantServiceService {
  specializationCategoryMap: any;
  specializationId: any;
  image1!: string;
  image2!: string;
  image3!: string;
  formData!: any;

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
          { value: 'Neurosurgeons', viewValue: 'Neurosurgeons' },
          { value: 'Homeopathic', viewValue: 'Homeopathic' },
          { value: 'Neurologists', viewValue: 'Neurologists' },
        ];
        this.specializationCategoryMap = {};
        mockSpecializations.forEach(spec => {
          this.specializationCategoryMap[spec.viewValue] = spec.value;
        });
        break;

      case 'Restaurant':
        mockSpecializations = [
          { value: 'Aagri Restaurants', viewValue: 'Aagri Restaurants' },
          { value: 'Banarasi Restaurants', viewValue: 'Banarsi Restaurants' },
          { value: 'Maharashtrian Restaurants', viewValue: 'Maharashtrian Restaurants' },
        ];
        break;
        case 'Beauty-Spa':
          mockSpecializations = [
            { value: 'Beauty Parlours', viewValue: 'Beauty Parlours'},
            { value: 'Bridal Makeup', viewValue: 'Bridal Makeup'},
            { value: 'Mehandi', viewValue: 'Mehandi' }
          ];
          break;
  
        case 'Salon':
          mockSpecializations = [
            { value: 'Hair salon', viewValue: 'Hair salon' },
            { value: 'Groom Makeup', viewValue: 'Groom Makeup' },
          ];
          break;
    }
    return of(mockSpecializations);
  }

  getMockRestaurantServices(): Observable<any[]> {
    const mockRestaurantServices = [
      { value: 'Emergency room services', viewValue: 'Emergency room services' },
      { value: 'X-ray/radiology services', viewValue: 'X-ray/radiology services' },
      { value: 'Blood services', viewValue: 'Blood services' },
      { value: 'Laboratory services', viewValue: 'Laboratory services' },
    ];
    return of(mockRestaurantServices);
  }

  getMockRestaurantFacilities(): Observable<any[]> {
    const mockRestaurantFacilities = [
      { value: 'Special Rooms', viewValue: 'Special Rooms' },
      { value: 'General Rooms', viewValue: 'General Rooms' },
      { value: 'xyz', viewValue: 'xyz' },
    ];
    return of(mockRestaurantFacilities);
  }

  
  uploadImage(imageData: string, body: any): Observable<any> {
    return this.http.post<any>('https://3q9pw22xbb.execute-api.us-east-1.amazonaws.com/devStage/demoreg', body)
      .pipe(
        tap(response => {
          console.log('Image uploaded successfully:', response);
          if (response.body) {
            const responseBody = JSON.parse(response.body);
            if (responseBody.objectUrl) {
              if (!this.image1) {
                this.image1 = responseBody.objectUrl;
                console.log('Assigned objectUrl to image1:', this.image1);
              } else if (!this.image2) {
                this.image2 = responseBody.objectUrl;
                console.log('Assigned objectUrl to image2:', this.image2);
              } else if (!this.image3) {
                this.image3 = responseBody.objectUrl;
                console.log('Assigned objectUrl to image3:', this.image3);
              } else {
                console.warn('All image variables are already assigned.');
              }
            } else {
              console.error('Response does not contain objectUrl');
            }
          } else {
            console.error('Empty response body');
          }
        }),
        catchError(error => {
          console.error('Error uploading image:', error);
          throw error;
        })
      );
  }

  fetchRestaurantSpecializationId(serviceCategory: string, specialization: string): Observable<number> {
    const url = `https://egebrbkmv7.execute-api.us-east-1.amazonaws.com/devStage/demoap1?services_name=${serviceCategory}&specialization_name=${specialization}`;
    return this.http.get<any>(url).pipe(
      tap(response => {
        console.log('Specialization ID fetched successfully:', response);
        const responseBody = JSON.parse(response.body);
        this.specializationId = responseBody.specialization_id;
        alert('SpecializationId fetched successfully ');
      }),
      map(response => {
        const responseBody = JSON.parse(response.body);
        return responseBody.specialization_id;
      }),
      catchError(error => {
        console.error('ServiceError fetching specialization ID:', error);
        alert('ServiceError fetching specialization ID. Please try again later.');
        return throwError(error);
      })
    );
  }
  

  submitFormData(formData: any, specializationId: number): Observable<any> {
    console.log('Submitting form data:', formData);
  
    if (!formData || !formData.firstFormGroup || !formData.fourthFormGroup) {
      console.error('Form data is incomplete or missing');
      return throwError('Form data is incomplete or missing');
    }
  
    const address = `${formData.firstFormGroup.blockNumberBuildingName}, ${formData.firstFormGroup.streetColonyName}, ${formData.firstFormGroup.area}, ${formData.firstFormGroup.landmark}, ${formData.firstFormGroup.city}, ${formData.firstFormGroup.State}, ${formData.firstFormGroup.pincode}`;
  
    const restaurant_info: RestaurantInfo = {
      "restaurant_name": formData.firstFormGroup.restaurant_name || '',
      "image1": this.image1 || '',
      "image2": this.image2 || '',
      "image3": this.image3 || '',
      "experience": formData.secondFormGroup.experience || 0, // Add experience if needed
      "address": address,  
      "speciality1": formData.secondFormGroup.speciality1 || '',
      "speciality2": formData.secondFormGroup.speciality2 || '',
      "speciality3": formData.secondFormGroup.speciality3 || '',
      "latitude": formData.fourthFormGroup.latitude || 0, 
      "longitude": formData.fourthFormGroup.longitude || 0, 
      "opening_time": formData.fifthFormGroup.opening_time || '',
      "closing_time": formData.fifthFormGroup.closing_time || '',
      "closing_day": formData.fifthFormGroup.closing_day || '',
      "contact_number1": formData.secondFormGroup.contact_number1 || '',
      "contact_number2": formData.secondFormGroup.contact_number2 || '',
      "whatsapp_number": formData.secondFormGroup.whatsapp_number || '',
      "Specialization_id": specializationId || 0,
    };
  
    const restaurant_details = {
      "offered_services": formData.fourthFormGroup.hospitalServices || [],
      "facilities": formData.fourthFormGroup.hospitalFacilities || [],
      "seating_type": formData.fourthFormGroup.seating_type,
      "gmail": formData.fourthFormGroup.gmail || '', // Add gmail if needed
      "another_opening_time": formData.fifthFormGroup.another_opening_time || '',
      "another_closing_time": formData.fifthFormGroup.another_closing_time || '',
      "mode_of_payment": formData.fourthFormGroup.mode_of_payment || [], // Add mode_of_payment if needed
      "id": 178,  
    };
  
    const completeFormData = {
      body: {
        restaurant_info: restaurant_info,
        restaurant_details: restaurant_details // Change to restaurant_details if this is the correct field name
      }
    };
  
    console.log('Complete form data to be submitted:', completeFormData);
  
    return this.http.post<any>('https://8ysl16bybi.execute-api.us-east-1.amazonaws.com/devStage/registration-form', completeFormData)
      .pipe(
        tap(response => {
          console.log('Form submitted successfully:', response);
        }),
        catchError(error => {
          console.error('Error submitting form:', error);
          if (error.status === 0) {
            console.error('Network error or CORS issue');
          }
          return throwError('Error submitting form. Please try again later.');
        })
      );
  }
  
        
}
