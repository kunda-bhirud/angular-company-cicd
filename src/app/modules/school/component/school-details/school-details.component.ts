import { Component, OnInit } from '@angular/core';
import { SchoolService } from '../../service/school.service';  // School service import
import { ActivatedRoute, Router } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-school-details',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './school-details.component.html',
  styleUrl: './school-details.component.css'
})
export class SchoolDetailsComponent implements OnInit {
  schoolDetails: any[] = [];  // Renamed to 'schoolDetails'
  pagedSections: any[] = []; 
  bookingFormVisible: boolean = false;

  constructor(private route: ActivatedRoute, private schoolService: SchoolService) { }  // Using SchoolService

  parseServices(servicesString: string): string[] {
    return JSON.parse(servicesString);
  }

  ngOnInit(): void {
    this.getSchoolDetails(1);  // Updated method call to fetch school details
  }

  toggleBookingFormVisibility(): void {
    this.bookingFormVisible = !this.bookingFormVisible;
  }

  getSchoolDetails(schoolId: number): void {  // Renamed method to 'getSchoolDetails'
    this.schoolService.getSchoolDetails(schoolId).subscribe(  // Calling SchoolService to fetch school details
      (data: { body: any; }) => {
        this.schoolDetails = data.body || [];
        localStorage.setItem('SchoolDetails', JSON.stringify(this.schoolDetails));  // Store school details in localStorage
        console.log('School Details:', this.schoolDetails[0]?.offered_services);
      },
      (error: any) => {
        console.error('Error fetching school details:', error);
      }
    );
  }
}
