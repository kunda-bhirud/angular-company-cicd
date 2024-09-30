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
     
  }

  toggleBookingFormVisibility(): void {
    this.bookingFormVisible = !this.bookingFormVisible;
  }


}
