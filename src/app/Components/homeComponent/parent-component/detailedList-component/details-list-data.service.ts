// details-list-data.service.ts
import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';

interface DetailsData {
  doctor: { id: number; specializations: string[] }[];
  engineer: { id: number; name: string; specializations?: string[]; field: string; experience: string }[];
  advocate: { id: number; name: string; specializations?: string[]; experience: string }[]; // Updated structure
  [key: string]: any;
}

@Injectable({
  providedIn: 'root',
})
export class DetailsDataService {
  getData(type: string): Observable<any[]> {
    // Replace this with your API call or dynamic data retrieval logic
    const data: DetailsData = {
      'doctor': [
        { id: 1, specializations: ['Neorologists', 'Dentist', 'Bones & Joints', 'Cardiology', 'Ayurvedic Doctors', 'General Doctors', 'Chest Specialist', 'Cosmetic Surgeons', 'Dietitians', 'Dermatologists'] },
        // { id: 6, specializations: ['Orthopedic Surgeon'] },
        // { id: 8, specializations: ['Dermatologist'] },
      ],
      'engineer': [
        { id: 2, name: 'John Engineer', field: 'Civil Engineering', experience: '8 years', specializations: ['Computer'] },
        { id: 4, name: 'Jane Engineer', field: 'Mechanical Engineering', experience: '10 years' },
        { id: 5, name: 'Bob Engineer', field: 'Electrical Engineering', experience: '6 years' },
        { id: 7, name: 'Alice Engineer', field: 'Software Engineering', experience: '12 years' },
      ],
      'advocate': [
        { id: 3, name: 'Advocate', specializations: ['Legal Matters'], experience: '10 years' },
      ],
    };

    return of(data[type] || []);
  }
}
