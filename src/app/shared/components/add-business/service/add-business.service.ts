import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable, of, throwError } from 'rxjs';
import { catchError, map, tap } from 'rxjs/operators';

interface SpecializationResponse {
  specializationId: number;
  // Add other properties if needed
}

@Injectable({
  providedIn: 'root'
})
export class AddBusinessService {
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
          { value: 'Maharashtrian', viewValue: 'Maharashtrian' },
          { value: 'Bangali', viewValue: 'Bangali' },
          { value: 'Banarsi', viewValue: 'Banarsi' },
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
      { value: 'BreastSurgery', viewValue: 'Breast Surgery' },
    ];
    return of(mockAvailableSurgeries);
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

  fetchSpecializationId(serviceCategory: string, specialization: string): Observable<number> {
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
  
    const hospital_info = {
      "hospital_name": formData.firstFormGroup.hospital_name || '',
      "doctor_name": formData.thirdFormGroup.doctor_name || '',
      "qualification": formData.thirdFormGroup.qualification || '',
      "image1": this.image1 || '',
      "image2": this.image2 || '',
      "image3": this.image3 || '',
      "experience": formData.thirdFormGroup.experience || 0,  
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
  
    const hospital_details = {
      "offered_services": formData.fourthFormGroup.hospitalServices || [],
      "facilities": formData.fourthFormGroup.hospitalFacilities || [],
      "treatments": formData.fourthFormGroup.avaibleTreatments || [],
      "surgeries": formData.fourthFormGroup.availableSurgeries || [],
      "gmail": "",
      "first_visiting_fees": formData.fourthFormGroup.first_visiting_fees || '',
      "second_visiting_fees": formData.fourthFormGroup.second_visiting_fees || '',
      "another_opening_time": '',
      "another_closing_time": '',
      "id": 239,  
    };
  
    const completeFormData = {
      body: {
        hospital_info: hospital_info,
        hospital_details: hospital_details,
      }
    };
  
    return this.http.post<any>('https://8ysl16bybi.execute-api.us-east-1.amazonaws.com/devStage/registration-form', completeFormData)
      .pipe(
        tap(response => {
          console.log('Form submitted successfully:', response);
        }),
        catchError(error => {
          console.error('Error submitting form:', error);
          return throwError(error);
        })
      );
  }
    
}
