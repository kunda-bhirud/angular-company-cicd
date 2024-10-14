import { Component, OnInit } from '@angular/core';
import { SanitaryService } from '../../services/sanitary.service'; // Updated service import
import { ActivatedRoute } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-sanitary-details', // Updated selector name
  standalone: true,
  imports: [CommonModule],
  templateUrl: './sanitary-details.component.html', // Update template name
  styleUrls: ['./sanitary-details.component.css'] // Update style name
})
export class SanitaryDetailsComponent implements OnInit { // Updated class name
  sanitaryDetails: any[] = []; // Updated variable name
  bookingFormVisible: boolean = false;
  loading: boolean = true; // Add loading variable for spinner

  constructor(
    private route: ActivatedRoute,
    private sanitaryService: SanitaryService // Updated service variable
  ) { }

  parseServices(servicesString: string): string[] {
    return servicesString ? servicesString.split(',') : [];
  }

  ngOnInit(): void {
    const sanitaryId = 4; // You can change this to fetch dynamically if needed
    this.getSanitaryDetails(sanitaryId); // Updated method call
  }

  getSanitaryDetails(sanitaryId: number): void { // Updated method name
    this.loading = true; // Show spinner before data load
    this.sanitaryService.getSanitaryDetails(sanitaryId).subscribe( // Updated service method
      (data: { body: any }) => {
        this.sanitaryDetails = data.body || []; // Updated variable name
        localStorage.setItem('SanitaryDetails', JSON.stringify(this.sanitaryDetails)); // Store data in localStorage
        this.loading = false; // Hide spinner after data is loaded
        console.log('Sanitary Details:', this.sanitaryDetails); // Updated console log
      },
      (error: any) => {
        console.error('Error fetching sanitary details:', error); // Updated error log
        this.loading = false; // Hide spinner on error
      }
    );
  }

  toggleBookingFormVisibility(): void {
    this.bookingFormVisible = !this.bookingFormVisible;
  }
}
