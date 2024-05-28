import { Component } from '@angular/core';
import { switchMap } from 'rxjs';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatStepperModule } from '@angular/material/stepper';
import { MatInputModule } from '@angular/material/input';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatButtonModule } from '@angular/material/button';
import { MatSelectModule } from '@angular/material/select'; // Add this
import { MatOptionModule } from '@angular/material/core';   // Add this
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { SalonServiceService } from '../salon-registration/service/salon-service.service';
import { BeautySpaServiceService } from './service/beauty-spa-service.service';

@Component({
  selector: 'app-beauty-spa-registration',
  standalone: true,
  templateUrl: './beauty-spa-registration.component.html',
  styleUrl: './beauty-spa-registration.component.css',
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatStepperModule,
    MatInputModule,
    MatFormFieldModule,
    MatButtonModule,
    MatSelectModule,
    MatOptionModule,
    MatProgressSpinnerModule,
    MatStepperModule
    // any other modules you need
  ]
})
export class BeautySpaRegistrationComponent {


  firstFormGroup: FormGroup;
  secondFormGroup: FormGroup;
  thirdFormGroup: FormGroup;
  fourthFormGroup: FormGroup;
  fifthFormGroup: FormGroup;
  formData: any;

  serviceCategories: any[] = [];
  specializationCategoryMap: { [key: string]: number } = {
    "Category1": 1, 
    "Category2": 2, 
  };
  specializationCategories: { value: string, viewValue: string }[] = [];
  beautySpaServices: any[] = [];
  beautySpaFacilities: any[] = [];
  beautySpaTreatments: any[] = [];
  beautySpaMakeUp: any[] = [];

  beautySpaHairCare: any[] = [];
  beautySpaNails: any[] = [];
  beautySpaMassage: any[] = [];

  

  selectedSpecializationControl = new FormControl();
  selectedModuleIndex: any[] = [];
  selectCategory: any;
  selectedImages: { [key: number]: string } = {};

  uploadSuccess = false;
  uploading: boolean[] = [false, false, false];
  uploadInProgress: boolean = false; // Variable to track whether upload is in progress
  imageUploadStatus: boolean[] = [false, false, false];
  allImagesUploaded: boolean = false;


  days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
  selectedDays: { [key: string]: boolean } = {};
  selectedDay: string | null = null;

 
  showUploadResetButtons: boolean[] = [false, false, false];
index: any;
imageUrls!: string[];


specializationId!: number;
  formGroup!: FormGroup<{ closedDay: FormControl<string | null>; }>; 
skin_care_treatments: any;
Make: any;
MakeUp: any;
HairCare: any;
Nails: any;
Massage: any;
salonTreatments: any;
salonHairCare: any;
salonNails: any;
salonMassage: any;
// isCustomSelected: any;

  constructor(
    private  beautySpaService: BeautySpaServiceService,
    private formBuilder: FormBuilder,
    
   
  ) {
    this.firstFormGroup = this.formBuilder.group({
      parlour_name: ['', Validators.required],
      category: ['', Validators.required],
      specializationCategoryInput: ['', Validators.required],
      Specializationcategory: ['', Validators.required],
      restaurant_name: ['', Validators.required],
      pincode: ['', Validators.required],
      blockNumberBuildingName: ['', Validators.required],
      streetColonyName: ['', Validators.required],
      area: ['', Validators.required],
      landmark: ['', Validators.required],
      State: ['', Validators.required],
      city: ['', Validators.required],
      specialization_id: [null],
      specializationId: ''
    });

    this.secondFormGroup = this.formBuilder.group({
      experience: ['', Validators.required],
      contactPersonName: ['', Validators.required],
      contact_number1: ['', Validators.required],
      contact_number2: ['', Validators.required],
      whatsapp_number: ['', Validators.required],
    });
  
    this.thirdFormGroup = this.formBuilder.group({
      closing_day: ['', Validators.required],
      opening_time: ['', Validators.required],
      closing_time: ['', Validators.required],
      opensAtPeriod: ['', Validators.required],
      closesAt: ['', Validators.required],
      closesAtPeriod: ['', Validators.required],
      another_opening_time: ['', Validators.required],
      another_closing_time: ['', Validators.required],
    });
  
    this.fourthFormGroup = this.formBuilder.group({
      image1: ['', Validators.required],
      image2: ['', Validators.required],
      image3: ['', Validators.required],
    });

    this.fifthFormGroup = this.formBuilder.group({
      offered_services: ['', Validators.required],
      facilities: ['', Validators.required],
      skin_care_treatments: ['', Validators.required],
      makeup: ['', Validators.required],
      hair_care: ['', Validators.required],
      nails: ['', Validators.required],
      massage: ['', Validators.required],
      price_range: ['', Validators.required],
      latitude: ['', Validators.required],
      seating_type: ['', Validators.required],
      longitude: ['', Validators.required],
      mode_of_payment: ['', Validators.required]
    });

  }

  ngOnInit(): void {
    // Fetch initial data
    this.fetchServiceCategories();
    this.fetchBeautySpaServices();
    this.fetchBeautySpafacilities();
    this.fetchBeautySpaTreatments();
    this.fetchBeautySpaMakeUp();
    this.fetchBeautySpaHairCare();
    this.fetchBeautySpaNails();
    this.fetchBeautySpaMassage();
  }


        // ////
  fetchServiceCategories(): void {
    this. beautySpaService.getMockServiceCategories().subscribe((categories: any[]) => {
      this.serviceCategories = categories;
    });
    this.formGroup = this.formBuilder.group({
      closedDay: [''],
    });
  }

 
  
  onServiceCategoryChange(): void {
    const selectedServiceCategory = this.firstFormGroup.get('category')?.value;
    this. beautySpaService.getMockSpecializationCategories(selectedServiceCategory).subscribe((specializations: any[]) => {
      this.specializationCategories = specializations;
  
      // Populate specializationCategoryMap
      this.specializationCategoryMap = {}; // Reset the map
      this.specializationCategories.forEach(spec => {
        // this.specializationCategoryMap[spec.viewValue] = spec.value;
      });
    });
  }


                                  //SpecializationCategory Change method

 onSpecializationCategoryChange(): void {
  const selectedServiceCategory = this.firstFormGroup.get('category')?.value;
  const selectedSpecializationCategory = this.firstFormGroup.get('Specializationcategory')?.value;

  this.beautySpaService.fetchBeautySpaSpecializationId(selectedServiceCategory, selectedSpecializationCategory)
    .subscribe(
      (specializationId: number) => {
        if (specializationId) {
          console.log('Specialization ID:', specializationId);
          this.specializationId = specializationId;
          this.firstFormGroup.patchValue({ specialization_id: specializationId });
        } else {
          console.log('Specialization ID not found');
        }
      },
      error => {
        console.error('Error fetching specialization ID:', error);
        alert('Error fetching specialization ID. Please try again.');
      }
    );
}


  

  get isCustomSelected() {
    return this.fourthFormGroup.get('Specializationcategory')?.value === 'custom';
  }

  fetchBeautySpaServices(): void {
    this. beautySpaService.getMockBeautySpaServices().subscribe((services: any[]) => {
      this.beautySpaServices = services;
    });
  }

  

  fetchBeautySpafacilities(): void {
    this. beautySpaService.getMockBeautySpaFacilities().subscribe((facilities: any[]) => {
      this.beautySpaFacilities = facilities;
    });
  }

  fetchBeautySpaTreatments(): void {
    this. beautySpaService.getMockBeautySpaTreatments().subscribe((skin_care_treatments: any[]) => {
      this.beautySpaTreatments = skin_care_treatments;
    });
  }

  fetchBeautySpaMakeUp(): void {
    this. beautySpaService.getMockBeautySpaMakeUp().subscribe((makeup: any[]) => {
      this.beautySpaMakeUp = makeup;
    });
  }

  fetchBeautySpaHairCare(): void {
    this. beautySpaService.getMockBeautySpaHairCare().subscribe((hair_care: any[]) => {
      this.beautySpaHairCare = hair_care;
    });
  }

  fetchBeautySpaNails(): void {
    this. beautySpaService.getMockBeautySpaNails().subscribe((nails: any[]) => {
      this.beautySpaNails = nails;
    });
  }

  fetchBeautySpaMassage(): void {
    this. beautySpaService.getMockBeautyMassage().subscribe((massage: any[]) => {
      this.beautySpaMassage = massage;
    });
  }

  isClosedDay(day: string): boolean {
    return this.formGroup?.get('closedDay')?.value === day;
  }

  resetDays(): void {
    this.days.forEach(day => {
      this.selectedDays[day] = false;
    });
  }

  toggleClosedDay(day: string): void {
    this.thirdFormGroup?.get('closedDay')?.setValue(day);
    this.resetDays();
    this.selectedDay = day;
  }
  
  getCircleColor(day: string): string {
    return this.selectedDay === day ? 'red' : 'green';
  }
  

  resetImage(index: number): void {
    this.selectedImages[index] = '';
    this.fourthFormGroup.get('imageUpload' + index)?.setValue('');
    this.showUploadResetButtons[index] = false;
  }

                // method for image uploading

  uploadImage(index: number): void {
    this.uploadInProgress = true;
    this.uploading[index] = true;
    const imageData = this.selectedImages[index];

    const body = {
      body: {
        "s3BucketName": "s3hospitalbucket",
        "folderName": "hospital_info",
        "fileName": "image" + index,
        "base64Url": ""
      }
    };

    this. beautySpaService.uploadImage(imageData, body).subscribe(response => {
      this.uploading[index] = false;
      this.showUploadResetButtons[index] = false;
    }, error => {
      console.error('Error uploading image:', error);
      this.uploading[index] = false;
    }).add(() => {
      this.uploadInProgress = false;
    });
  }



 
  
  
areAllImagesUploaded(): boolean {
    return this.imageUploadStatus.every(status => status);
  }
 
  areAllFormControlsValid(): boolean {
    const firstFormValid = this.firstFormGroup.valid;
    const secondFormValid = this.secondFormGroup.valid;
    const thirdFormValid = this.thirdFormGroup.valid;
    const fourthFormValid = this.fourthFormGroup.valid;
    const fifthFormValid = this.fifthFormGroup.valid;
  
    return firstFormValid && secondFormValid && thirdFormValid && fourthFormValid  && fifthFormValid;
  }
  
  onFileSelected(event: any, index: number) {
    const file: File = event.target.files[0];
  
    if (file) {
      const reader = new FileReader();
      reader.onload = (e: any) => {
        this.selectedImages[index] = e.target.result;
        this.showUploadResetButtons[index] = true;
        this.imageUploadStatus[index] = true; // Mark image as selected
      };
      reader.readAsDataURL(file);
    } else {
      // If no file is selected, mark image as not selected
      this.imageUploadStatus[index] = false;
    }
  }


  

  submitFullFormData(): void {
    // Merge form data from all form groups
    const formData = {
      firstFormGroup: this.firstFormGroup.value,
      secondFormGroup: this.secondFormGroup.value,
      thirdFormGroup: this.thirdFormGroup.value,
      fourthFormGroup: this.fourthFormGroup.value,
      fifthFormGroup: this.fifthFormGroup.value,
    };
  
    // Log formData and specializationId for debugging
    console.log('Form Data:', formData);
    console.log('Specialization ID:', this.specializationId);
  
    // Check if specializationId is defined
    if (this.specializationId !== undefined && this.specializationId !== null) {
      // Call the service method and pass the formData and specializationId
      this. beautySpaService.submitFormData(formData, this.specializationId).subscribe(
        response => {
          console.log('Form submitted successfully', response);
        },
        error => {
          console.error('Error submitting form:', error);
        }
      );
    } else {
      console.error('Specialization ID is not defined');
    }
  }
                           
  resetForm() {
    this.firstFormGroup.reset();
    this.secondFormGroup.reset();
    
  }


}
