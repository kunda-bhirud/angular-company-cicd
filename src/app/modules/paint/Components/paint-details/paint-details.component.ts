import { Component, OnInit, TemplateRef, ViewChild } from '@angular/core';
import { PaintService } from '../../services/paint.service';
import { ActivatedRoute } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-paint-details',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './paint-details.component.html',
  styleUrls: ['./paint-details.component.css']
})
export class PaintDetailsComponent implements OnInit {

  electricianDetails: any[] = [];  // Initialize as an empty array
  pagedSections: any[] = []; 
  bookingFormVisible: boolean = false;
  @ViewChild('errorDialog') errorDialog!: TemplateRef<any>;
  errorMessage: string = '';
  dialog: any;
  loading: boolean = true;


  uploadedImages: string[] = []; // Array to hold the URLs of uploaded images
  successMessage: string = ''; // Message to display upon successful upload
electrical: any;
paint: any;

  constructor(private route: ActivatedRoute, private paintService: PaintService) {}
  parseServices(servicesString: string): string[] {
    return JSON.parse(servicesString);
  }

  ngOnInit(): void {
    this.getElectricianDetails(1);
  }

  toggleBookingFormVisibility(): void {
    this.bookingFormVisible = !this.bookingFormVisible;
  }
  getElectricianDetails(electricianId: number): void {
    this.paintService.getElectricianDetails(electricianId).subscribe(
      (data: { body: any; }) => {
        this.electricianDetails = data.body || [];
        localStorage.setItem('electricianDetails', JSON.stringify(this.electricianDetails));
        console.log('Electrician Details:', this.electricianDetails[0]?.offered_services);
        this.loading = false;
        this.electrical = this.electricianDetails[0]; 
      },
      (error: any) => {
        console.error('Error fetching electrical services by category:', error);
          this.errorMessage = 'Error fetching electrical services by category. Please try again later.';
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
}

