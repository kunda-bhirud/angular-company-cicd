import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable, of, throwError } from 'rxjs';
import { catchError, map, tap } from 'rxjs/operators';

interface SpecializationResponse {
  specializationId: number;
  // Add other properties if needed
}

interface SalonsInfo {
  salons_name: string;
  image1: string;
  image2: string;
  image3: string;
  address: string;
  latitude: number;
  longitude: number;
  opening_time: string;
  closing_time: string;
  closing_day: string;
  contact_number1: string;
  contact_number2: string;
  whatsapp_number: string;
  Specialization_id: number;
  experience?: number;  
}
@Injectable({
  providedIn: 'root'
})
export class SalonServiceService {

  specializationCategoryMap: any;
  specializationId: any;
  image1!: string;
  image2!: string;
  image3!: string;
  formData!: any;
  SalonsMakeUp: any[] = [];
  HairCare: any[] = [];
  selectedSalonServices$: any;
  getSalonDetails: any;

  constructor(private http: HttpClient) { }

  getMockServiceCategories(): Observable<any[]> {
    const mockServiceCategories = [
      { value: 'Hospital', viewValue: 'Hospital' },
      { value: 'Restaurant', viewValue: 'Restaurant' },
      { value: 'Beauty-spa', viewValue: 'Beauty-spa' },
      { value: 'salons', viewValue: 'salons' },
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
        case 'Beauty_spa':
          mockSpecializations = [
            { value: 'Beauty Parlours', viewValue: 'Beauty Parlours'},
            { value: 'Bridal Makeup', viewValue: 'Bridal Makeup'},
            { value: 'Mehandi', viewValue: 'Mehandi' }
          ];
          break;
  
        case 'salons':
          mockSpecializations = [
            { value: 'Hair salon', viewValue: 'Hair salon' },
            { value: 'Groom Makeup', viewValue: 'Groom Makeup' },
          ];
          break;
    }
    return of(mockSpecializations);
  }

  getMockSalonsServices(): Observable<any[]> {
    const mockSalonsServices = [
      { value: 'Emergency room services', viewValue: 'Emergency room services' },
      { value: 'X-ray/radiology services', viewValue: 'X-ray/radiology services' },
      { value: 'Blood services', viewValue: 'Blood services' },
      { value: 'Laboratory services', viewValue: 'Laboratory services' },
    ];
    return of(mockSalonsServices);
  }

  getMockSalonsFacilities(): Observable<any[]> {
    const mockSalonsFacilities = [
      { value: 'Special Rooms', viewValue: 'Special Rooms' },
      { value: 'General Rooms', viewValue: 'General Rooms' },
      { value: 'xyz', viewValue: 'xyz' },
    ];
    return of(mockSalonsFacilities);
  }

  getMockSalonsTreatments(): Observable<any[]> {
    const skin_care_treatments = [
      { value: 'Skin_care', viewValue: 'Skin_care' },
      { value: 'Treatments2', viewValue: 'Treatments2' },
      { value: 'Treatments3', viewValue: 'Treatments3' },
    ];
    return of(skin_care_treatments);
  }

  getMockSalonsMakeUp(): Observable<any[]>{
    const mockSalonsMakeUp = [
      { value: 'MakeUp1',  viewValue: 'MakeUp1'},
      { value: 'MakeUp2',  viewValue: 'MakeUp2'},
      { value: 'MakeUp3',  viewValue: 'MakeUp3'},
    ];
    return of(mockSalonsMakeUp)
  }

  getMockSalonsHairCare(): Observable<any[]> {
    const mockSalonsHairCare = [
      { value: 'HairCare1', viewValue: 'HairCare1' },
      { value: 'HairCare2', viewValue: 'HairCare2' },
      { value: 'HairCare3', viewValue: 'HairCare3' },
    ];
    return of(mockSalonsHairCare);
  }

  

  getMockSalonsNails(): Observable<any[]> {
    const mockSalonsNails = [
      { value: 'Nail1', viewValue: 'Nail1' },
      { value: 'Nail2', viewValue: 'Nail2' },
      { value: 'Nail3', viewValue: 'Nail3' },
    ];
    return of(mockSalonsNails);
  }

  getMockSalonsMassage(): Observable<any[]> {
    const mockSalonsMassage = [
      { value: 'Massage1', viewValue: 'Massage1' },
      { value: 'Massage2', viewValue: 'Massage2' },
      { value: 'Massage3', viewValue: 'Massage3' },
    ];
    return of(mockSalonsMassage);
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

  fetchSalonSpecializationId(serviceCategory: string, specialization: string): Observable<number> {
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
  
    const salons_info: SalonsInfo = {
      "salons_name": formData.firstFormGroup.restaurant_name || '',
      "image1": this.image1 || '',
      "image2": this.image2 || '',
      "image3": this.image3 || '',
      "experience": formData.secondFormGroup.experience || 0, // Add experience if needed
      "address": address,  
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
  
    const salons_details = {
      "offered_services": formData.fourthFormGroup.hospitalServices || [],
      "facilities": formData.fourthFormGroup.hospitalFacilities || [],
      "skin_care_treatments": formData.fifthFormGroup.skin_care_treatments || [],
      "makeup": formData.fifthFormGroup.makeup || [],
      "hair_care": formData.fifthFormGroup.hair_care || [],
      "nails": formData.fifthFormGroup.nails || [],
      "massage": formData.fifthFormGroup.massage || [],
      "price_range": formData.fifthFormGroup.price_range || 0,
      "gmail": formData.fourthFormGroup.gmail || '', // Add gmail if needed
      "another_opening_time": formData.fifthFormGroup.another_opening_time || '',
      "another_closing_time": formData.fifthFormGroup.another_closing_time || '',
      "mode_of_payment": formData.fourthFormGroup.mode_of_payment || [], // Add mode_of_payment if needed
      "id": 8,  
    };
  
    const completeFormData = {
      body: {
        salons_info: salons_info,
        salons_details: salons_details // Change to restaurant_details if this is the correct field name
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

