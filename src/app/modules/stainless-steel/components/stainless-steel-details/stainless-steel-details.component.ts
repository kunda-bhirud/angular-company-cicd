import { Component, Input, OnInit, TemplateRef, ViewChild } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { StainlessSteelService } from '../../services/stainless-steel.service';
import { CommonModule } from '@angular/common';
import { BehaviorSubject } from 'rxjs';

@Component({
  selector: 'app-stainless-steel-details',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './stainless-steel-details.component.html',
  styleUrls: ['./stainless-steel-details.component.css']
})
export class StainlessSteelDetailsComponent implements OnInit {
  steelDetails: any[] = [];  
  pagedSections: any[] = []; 
  bookingFormVisible: boolean = false;
  @ViewChild('errorDialog') errorDialog!: TemplateRef<any>;
  errorMessage: string = '';
  dialog: any;
  loading: boolean = true;

  uploadedImages: string[] = []; 
  successMessage: string = ''; 
  selectedStainlessSteel: any;

  constructor(private route: ActivatedRoute, private stainlessSteelService: StainlessSteelService) {}

  ngOnInit(): void {
    this.getStainlessSteelDetails(1);
    this.stainlessSteelService.selectedStainlessSteel$.subscribe((stainlessSteel) => { 
    this.selectedStainlessSteel = stainlessSteel; 
    });


  }

  toggleBookingFormVisibility(): void {
    this.bookingFormVisible = !this.bookingFormVisible;
  }

  getStainlessSteelDetails(stainlessSteelId: number): void {
    this.loading = true; // Show spinner before data load
    this.stainlessSteelService.getStainlessSteelDetails(stainlessSteelId).subscribe(
      (data: { body: any; }) => {
        if (data && data.body) {
          this.steelDetails = data.body.map((item: any) => {
            return {
              ...item,
              offered_services: Array.isArray(item.offered_services)
                ? item.offered_services
                : JSON.parse(item.offered_services || '[]'), // Parse offered_services as an array or return an empty array
  
              mode_of_payment: Array.isArray(item.mode_of_payment)
                ? item.mode_of_payment
                : JSON.parse(item.mode_of_payment || '[]'), // Parse mode_of_payment as an array or return an empty array
  
              gmail: item.gmail ? item.gmail.replace(/"/g, '') : '' // Remove extra quotes from gmail
            };
          });
          localStorage.setItem('steelDetails', JSON.stringify(this.steelDetails));
          console.log('Stainless Steel Details:', this.steelDetails[0]?.offered_services);
        } else {
          this.steelDetails = [];
        }
        this.loading = false;
      },
      (error: any) => {
        console.error('Error fetching stainless steel details:', error);
        this.errorMessage = 'Error fetching stainless steel details. Please try again later.';
        this.loading = false;
        this.showErrorDialog(this.errorMessage);
      }
    );
  }
  

  showErrorDialog(errorMessage: string): void {
    this.dialog.open(this.errorDialog, {
      data: { message: errorMessage },
    });
  }

  closeErrorDialog(): void {
    this.dialog.closeAll();
  }

  // This method handles the file input change event
  onFileChange(event: Event): void {
    const input = event.target as HTMLInputElement;

    if (input.files) {
      const files = Array.from(input.files);
      this.uploadedImages = []; // Clear the array for new uploads

      files.forEach(file => {
        const reader = new FileReader();
        reader.onload = (e: any) => {
          this.uploadedImages.push(e.target.result); // Add the uploaded image URL to the array
          this.successMessage = 'Photo uploaded successfully!'; // Set success message
        };
        reader.readAsDataURL(file); // Convert the file to base64 string
      });
    }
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
