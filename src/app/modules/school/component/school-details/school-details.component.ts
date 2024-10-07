import { Component, OnInit } from '@angular/core';
import { SchoolService } from '../../service/school.service';
import { ActivatedRoute } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-school-details',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './school-details.component.html',
  styleUrls: ['./school-details.component.css']
})
export class SchoolDetailsComponent implements OnInit {
  schoolDetails: any[] = [];
  bookingFormVisible: boolean = false;
  loading: boolean = true; // Add loading variable for spinner

  constructor(
    private route: ActivatedRoute,
    private schoolService: SchoolService
  ) { }

  parseServices(servicesString: string): string[] {
    return servicesString ? servicesString.split(',') : [];
  }

  ngOnInit(): void {
    const schoolId = 1;  // You can change this to fetch dynamically if needed
    this.getSchoolDetails(schoolId);
  }

  getSchoolDetails(schoolId: number): void {
    this.loading = true;  // Show spinner before data load
    this.schoolService.getSchoolDetails(schoolId).subscribe(
      (data: { body: any }) => {
        this.schoolDetails = data.body || [];
        localStorage.setItem('SchoolDetails', JSON.stringify(this.schoolDetails));  // Store data in localStorage
        this.loading = false;  // Hide spinner after data is loaded
        console.log('School Details:', this.schoolDetails);
      },
      (error: any) => {
        console.error('Error fetching school details:', error);
        this.loading = false;  // Hide spinner on error
      }
    );
  }

  toggleBookingFormVisibility(): void {
    this.bookingFormVisible = !this.bookingFormVisible;
  }
}
