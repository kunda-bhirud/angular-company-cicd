import { Component, Input, OnInit, TemplateRef, ViewChild } from '@angular/core';
import { BeautySpaService } from '../../services/beauty-spa.service';
import { ActivatedRoute } from '@angular/router';
import { CommonModule } from '@angular/common';

import { IBeautySpa } from '../../beauty-spa.interface';

@Component({
  selector: 'app-beauty-spa-details',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './beauty-spa-details.component.html',
  styleUrls: ['./beauty-spa-details.component.css']
})

export class BeautySpaDetailsComponent implements OnInit {
  parlour: IBeautySpa[] = []
  ParlourDetails: IBeautySpa[] = [];
  pagedSections: IBeautySpa[] = [];
  bookingFormVisible: boolean = false;
  @ViewChild('errorDialog') errorDialog!: TemplateRef<string>;
  errorMessage: string = '';
  dialog: unknown;
  loading: boolean = true;
  /** Array to hold the URLs of uploaded images */
  uploadedImages: string[] = [];
  successMessage: string = '';
  selectedBeautyspa: IBeautySpa | undefined = undefined;

  constructor(private route: ActivatedRoute, private beautyspaService: BeautySpaService) { }
  beautyspaDetails(): void {
    this.getBeautyspaDetails(1);
  }

  ngOnInit() {
    this.getBeautyspaDetails(1);
    this.beautyspaService.selectedBeautyspa$.subscribe((beautyspa) => {
      this.selectedBeautyspa = beautyspa;
    }
    );
  }
  
  parseServices(services: string): string[] {
    // First, clean the string by removing square brackets, then split and trim each item
    const cleanedServices = services.replace(/[\[\]"']/g, ''); // Removes square brackets
    return cleanedServices.split(',').map((service) => service.trim());
  }



  getBeautyspaDetails(beautyspaId: number) {
    this.beautyspaService.getBeautyspaDetails(beautyspaId).subscribe(
      (data) => {
        this.parlour = data.body;

        if (this.parlour.length > 0) {
          /**Parse offered_services */
          if (typeof this.parlour[0].offered_services === 'string') {
            this.parlour[0].offered_services = this.parseServices(this.parlour[0].offered_services);
          }

          if (this.parlour.length > 0) {

            if (typeof this.parlour[0].facilities === 'string') {
              this.parlour[0].facilities = this.parseServices(this.parlour[0].facilities);
            }
          }

          if (typeof this.parlour[0].mode_of_payment === 'string') {
            try {
              this.parlour[0].mode_of_payment = JSON.parse(this.parlour[0].mode_of_payment);
            } catch (error) {
              console.error('Error parsing mode_of_payment:', error);
              this.parlour[0].mode_of_payment = [];
            }
          }

          if (this.parlour[0].massage) {
            if (typeof this.parlour[0].massage === 'string') {
              /**  Parse string input */
              this.parlour[0].massage = this.parseServices(this.parlour[0].massage);
            } else if (Array.isArray(this.parlour[0].massage)) {
              // If it's already an array, do nothing
              console.log('Massage is already an array:', this.parlour[0].massage);
            } else {
              // Handle unexpected cases
              console.error('Unexpected type for massage:', typeof this.parlour[0].massage);
              this.parlour[0].massage = [];
            }
          }
          if (typeof this.parlour[0].makeup === 'string') {
            try {
              this.parlour[0].makeup = JSON.parse(this.parlour[0].makeup);
            } catch (error) {
              console.error('Error parsing mode_of_payment:', error);
              this.parlour[0].makeup = [];
            }
          }
          if (typeof this.parlour[0].hair_care === 'string') {
            try {
              this.parlour[0].hair_care = JSON.parse(this.parlour[0].hair_care);
            } catch (error) {
              console.error('Error parsing mode_of_payment:', error);
              this.parlour[0].hair_care = [];
            }
          }
          if (typeof this.parlour[0].skin_care_treatments === 'string') {
            try {
              this.parlour[0].skin_care_treatments = JSON.parse(this.parlour[0].skin_care_treatments);
            } catch (error) {
              console.error('Error parsing mode_of_payment:', error);
              this.parlour[0].skin_care_treatments = [];
            }
          }
          if (typeof this.parlour[0].nails === 'string') {
            try {
              this.parlour[0].nails = JSON.parse(this.parlour[0].nails);
            } catch (error) {
              console.error('Error parsing mode_of_payment:', error);
              this.parlour[0].nails = [];
            }
          }


        }
        localStorage.setItem('ParlourDetails', JSON.stringify(this.parlour));
        console.log('Parlour Details:', this.parlour[0]);
      },
      (error) => {
        console.error('Error fetching parlour details:', error);
      }
    );

  }

  onFileChange(event: Event) {
    const input = event.target as HTMLInputElement;

    if (input.files && input.files.length > 0) {
      const files = Array.from(input.files);
      files.forEach((file) => {
        const reader = new FileReader();
        reader.onload = () => {
          if (reader.result) {
            // Push the image URL to the uploadedImages array
            this.uploadedImages.push(reader.result as string);
          }
        };
        reader.readAsDataURL(file); // Read the file as a data URL
      });

      this.successMessage = 'Files uploaded successfully!';
    } else {
      console.error('No files selected.');
    }
  }


  beautyspa = {
    parlour_name: '',
    experience: '',
    opening_time: '',
    closing_time: '',
    closing_day: '',
    address: ''
  };

  @Input() images: { url: string }[] = [
    { url: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRY0N-xFW4v8QF0zJVqer0Nm8qGLSdPNUwthQ&s' },
    { url: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRY0N-xFW4v8QF0zJVqer0Nm8qGLSdPNUwthQ&s' },
    { url: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRY0N-xFW4v8QF0zJVqer0Nm8qGLSdPNUwthQ&s' }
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





