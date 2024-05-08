import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { catchError, of, tap } from 'rxjs';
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

        uploadImage(imageData: string, body: any): Observable<any> {
          return this.http.post<any>('https://3q9pw22xbb.execute-api.us-east-1.amazonaws.com/devStage/demoreg', body)
            .pipe(
              tap(response => {
                console.log('Image uploaded successfully:', response);
              }),
              catchError(error => {
                console.error('Error uploading image:', error);
                throw error;
              })
            );
        
        }

        // submitFormData(formData: any): Observable<any> {
         
        //   return this.http.post<any>('your-api-endpoint', formData).pipe(
        //     tap(response => {
        //       console.log('Form data submitted successfully:', response);
        //     }),
        //     catchError(error => {
        //       console.error('Error submitting form data:', error);
        //       throw error;
        //     })
        //   );
        // }


        submitFormData(formData: any): Observable<any> {
          const hospital_info = {
            "hospital_name": formData.firstFormGroup.hospital_name,
            "doctor_name": formData.thirdFormGroup.doctor_name,
            "qualification": formData.thirdFormGroup.qualification,
            "image1": formData.SixthFormGroup.image1,
            "image2": formData.SixthFormGroup.image2,
            "image3": formData.SixthFormGroup.image3,
            "experience": formData.thirdFormGroup.experience,
            "address": formData.firstFormGroup.address,
            "latitude": formData.fourthFormGroup.latitude,
            "longitude": formData.fourthFormGroup.longitude,
            "opening_time": formData.fifthFormGroup.opening_time,
            "closing_time": formData.fifthFormGroup.closing_time,
            "closing_day": formData.fifthFormGroup.closing_day,
            "contact_number1": formData.secondFormGroup.contact_number1,
            "contact_number2": formData.secondFormGroup.contact_number2,
            "whatsapp_number": formData.secondFormGroup.whatsapp_number,
            // "Specialization_id": formData.firstFormGroup.Specialization_id,
           
          };
      
          // const specialization = {
          //   "specialization_category": formData.firstFormGroup.Specializationcategory,
          //   "name": formData.thirdFormGroup.doctorName,
          //   "icon": "",
          // };

          const hospital_details = {
            // "offered_services": formData.fourthFormGroup.hospitalServices,
            // "facilities": formData.fourthFormGroup.hospitalFacilities,
            // "treatment": formData.fourthFormGroup. avaibleTreatments,
            // "surgeries": formData.fourthFormGroup.availableSurgeries,
            "gmail": "",
            "first_visiting_fees": formData.fourthFormGroup.first_visiting_fees,
            "second_visiting_fees": formData.fourthFormGroup.second_visiting_fees,
            "another_opening_time": '',
            "another_closing_time": '',
            "mode_of_payment": formData.fourthFormGroup.mode_of_payment,
            "id": 228,
          }
      
          const completeFormData = {
            "hospital_info": hospital_info,
            // "specialist": specialization,
            "hospital_details": hospital_details,
           
          };
      
         
          return this.http.post<any>('https://8ysl16bybi.execute-api.us-east-1.amazonaws.com/devStage/registration-form', completeFormData);
        }
      }
        
        
      

      

