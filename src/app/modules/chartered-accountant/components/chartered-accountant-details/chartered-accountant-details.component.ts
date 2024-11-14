import { Component, Input, OnInit } from '@angular/core';
import { CharteredAccountantService } from '../../services/chartered-accountant.service';
import { ActivatedRoute } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-chartered-accountant-details', // Changed component selector
  standalone: true,
  imports: [CommonModule],
  templateUrl: './chartered-accountant-details.component.html', // Changed template and style URLs
  styleUrls: ['./chartered-accountant-details.component.css']
})
export class CharteredAccountantDetailsComponent implements OnInit {
  charteredAccountantDetails: any[] = []; // Changed variable name
  bookingFormVisible: boolean = false;
  loading: boolean = true; // Add loading variable for spinner
  selectedCharteredAccountant: any; // Changed variable name

  constructor(
    private route: ActivatedRoute,
    private charteredAccountantService: CharteredAccountantService // Changed service injection
  ) { }

  parseServices(servicesString: string): string[] {
    return servicesString ? servicesString.split(',') : [];
  }

  ngOnInit(): void {
    const charteredAccountantId = 1;  // You can change this to fetch dynamically if needed
    this.getCharteredAccountantDetails(charteredAccountantId); // Changed method call
    this.charteredAccountantService.selectedCharteredAccountant$.subscribe((charteredAccountant: any) => { 
      this.selectedCharteredAccountant = charteredAccountant; // Changed variable name
    });
  }

  getCharteredAccountantDetails(charteredAccountantId: number): void { // Changed method name
    this.loading = true;  // Show spinner before data load
    this.charteredAccountantService.getCharteredAccountantDetails(charteredAccountantId).subscribe( // Changed service call
      (data: { body: any }) => {
        this.charteredAccountantDetails = data.body || []; // Changed variable name
        localStorage.setItem('CharteredAccountantDetails', JSON.stringify(this.charteredAccountantDetails));  // Store data in localStorage
        this.loading = false;  // Hide spinner after data is loaded
        console.log('Chartered Accountant Details:', this.charteredAccountantDetails); // Changed console log
      },
      (error: any) => {
        console.error('Error fetching chartered accountant details:', error); // Changed error log
        this.loading = false;  // Hide spinner on error
      }
    );
  }

  toggleBookingFormVisibility(): void {
    this.bookingFormVisible = !this.bookingFormVisible;
  }

  @Input() images: { url: string }[] = [
    { url: 'https://s3.amazonaws.com/s3hardwareinfo/image1.jpg' },
    { url: 'https://s3.amazonaws.com/s3hardwareinfo/image2.jpg' },
    { url: 'https://s3.amazonaws.com/s3hardwareinfo/image.jpg' }
  ];
  currentIndex = 0;
  
  goToImage(index: number) {
    this.currentIndex = index;
  }

  nextImage() {
    this.currentIndex = (this.currentIndex + 1) % this.images.length;
  }

  prevImage() {
    this.currentIndex = (this.currentIndex - 1 + this.images.length) % this.images.length;
  }
}
