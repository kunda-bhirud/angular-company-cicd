import { Component, Input, OnInit, TemplateRef, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';

import { IPlywood, IPlywoodApiResponse } from '../../plywood-interface';
import { plywoodService } from '../../services/plywood.service';
@Component({
  selector: 'app-plywood-details',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './plywood-details.component.html', 
  styleUrls: ['./plywood-details.component.css']  
})
export class PlywoodDetailsComponent implements OnInit {
  plywoodDetails: IPlywood[] = [];  
  pagedSections: IPlywood[] = []; 
  bookingFormVisible: boolean = false;
  @ViewChild('errorDialog') errorDialog!: TemplateRef<string>;
  errorMessage: string = '';
  dialog: any;
  loading: boolean = true;
  selectedPlywood: IPlywood | undefined = undefined;
  uploadedImages: string[] = []; 
  successMessage: string = ''; 

  constructor(private plywoodService: plywoodService) {} 

  parseServices(servicesString: string): string[] {
    return JSON.parse(servicesString);
  }

  ngOnInit(): void {
    this.getPlywoodDetails(1); 
    this.plywoodService.selectedPlywood$.subscribe((plywood) => {
      this.selectedPlywood = plywood;
    });
  }

  toggleBookingFormVisibility(): void {
    this.bookingFormVisible = !this.bookingFormVisible;
  }

  getPlywoodDetails(plywoodId: number): void {  
    this.plywoodService.getPlywoodDetails(plywoodId).subscribe(
      (response : IPlywoodApiResponse) => {
        if (response && response.body) {
          this.plywoodDetails = response.body.map((item: any) => {
            /**Parse JSON string fields like offered_services and mode_of_payment */
            return {
              ...item,
              offered_services: JSON.parse(item.offered_services),  
              mode_of_payment: JSON.parse(item.mode_of_payment)      
            };
          });
          /**Store in localStorage */
          localStorage.setItem('plywoodDetails', JSON.stringify(this.plywoodDetails));  
          console.log('Plywood Details:', this.plywoodDetails[0]?.offered_services);
        } else {
          console.error('No data found');
        }
        this.loading = false;
      },
      (error: string) => {
        console.error('Error fetching plywood services by category:', error);
        this.errorMessage = 'Error fetching plywood services by category. Please try again later.';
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

  /**This method handles the file input change event */
    onFileChange(event: Event): void {
    const input = event.target as HTMLInputElement;

    if (input.files) {
      const files = Array.from(input.files);
      /**Clear the array for new uploads */
      this.uploadedImages = []; 

      files.forEach(file => {
        const reader = new FileReader();
        reader.onload = (e: ProgressEvent<FileReader>) => {
          if (e.target && e.target.result) {
            this.uploadedImages.push(e.target.result as string);
            this.successMessage = 'Photo uploaded successfully!';
          }
        };
        reader.readAsDataURL(file);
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
