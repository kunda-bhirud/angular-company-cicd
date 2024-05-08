import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormControl, FormGroup, Validators } from '@angular/forms';
import { AddBusinessService } from './service/add-business.service';

@Component({
  selector: 'app-add-business',
  templateUrl: './add-business.component.html',
  styleUrls: ['./add-business.component.css']
})
export class AddBusinessComponent implements OnInit {
  formGroup!: FormGroup;
  firstFormGroup!: FormGroup;
  secondFormGroup!: FormGroup;
  thirdFormGroup!: FormGroup;
  fourthFormGroup!: FormGroup;
  fifthFormGroup!: FormGroup;
  SixthFormGroup!: FormGroup;

  serviceCategories: any[] = [];
  specializationCategories: any[] = [];
  hospitalServices: any[] = [];
  hospitalFacilities: any[] = [];
  hospitalTreatments: any[] = [];
  hospitalSurgeries: any[] = [];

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

  constructor(
    private businessService: AddBusinessService,
    private formBuilder: FormBuilder,
    
   
  ) {}

  ngOnInit(): void {
  
    this.firstFormGroup = this.formBuilder.group({
      category: ['', Validators.required],
      specializationCategoryInput: ['', Validators.required],
      Specializationcategory: ['', Validators.required],
      hospital_name: ['', Validators.required],
      pincode: ['', Validators.required],
      blockNumberBuildingName: ['', Validators.required],
      streetColonyName: ['', Validators.required],
      area: ['', Validators.required],
      landmark: ['', Validators.required],
      State: ['', Validators.required],
      city: ['', Validators.required],
    });
  
    this.secondFormGroup = this.formBuilder.group({
      contactPersonName: ['', Validators.required],
      contact_number1: ['', Validators.required],
      contact_number2: ['', Validators.required],
      whatsapp_number: ['', Validators.required],
    });
  
    this.thirdFormGroup = this.formBuilder.group({
      doctor_name: ['', Validators.required],
      qualification: ['', Validators.required],
      experience: ['', Validators.required],
    });
  
    this.fourthFormGroup = this.formBuilder.group({
      hospitalServices: ['', Validators.required],
      hospitalFacilities: ['', Validators.required],
      avaibleTreatments: [[]], // Set to an empty array
      availableSurgeries: ['', Validators.required],
      latitude: ['', Validators.required],
      longitude: ['', Validators.required],
      first_visiting_fees: ['', Validators.required],
      second_visiting_fees: ['', Validators.required],
      mode_of_payment: ['', Validators.required],
    });
  
    this.fifthFormGroup = this.formBuilder.group({
      closing_day: ['', Validators.required],
      opening_time: ['', Validators.required],
      closing_time: ['', Validators.required],
      opensAtPeriod: ['', Validators.required],
      closesAt: ['', Validators.required],
      closesAtPeriod: ['', Validators.required],
    });
  
    this.SixthFormGroup = this.formBuilder.group({
      image1: ['', Validators.required],
      image2: ['', Validators.required],
      image3: ['', Validators.required],
    });
  
    // Fetch initial data
    this.fetchServiceCategories();
    this.fetchHospitalServices();
    this.fetchHospitalfacilities();
    this.fetchHospitalTreatments();
    this.fetchAvailableSurgeries();
  }


        // ////
  fetchServiceCategories(): void {
    this.businessService.getMockServiceCategories().subscribe((categories: any[]) => {
      this.serviceCategories = categories;
    });
    this.formGroup = this.formBuilder.group({
      closedDay: [''],
    });
  }

  onServiceCategoryChange(): void {
    const selectedServiceCategory = this.firstFormGroup.get('category')?.value;
    this.businessService.getMockSpecializationCategories(selectedServiceCategory).subscribe((specializations: any[]) => {
      this.specializationCategories = specializations;
    });
  }

  get isCustomSelected() {
    return this.SixthFormGroup.get('Specializationcategory')?.value === 'custom';
  }

  fetchHospitalServices(): void {
    this.businessService.getMockHospitalServices().subscribe((services: any[]) => {
      this.hospitalServices = services;
    });
  }

  fetchHospitalfacilities(): void {
    this.businessService.getMockHospitalFacilities().subscribe((facilities: any[]) => {
      this.hospitalFacilities = facilities;
    });
  }

  fetchHospitalTreatments(): void {
    this.businessService.getMockHospitalTreatments().subscribe((treatment: any[]) => {
      this.hospitalTreatments = treatment;
    });
  }

  fetchAvailableSurgeries(): void {
    this.businessService.getMockAvailableSurgeries().subscribe((surgeries: any[]) => {
      this.hospitalSurgeries = surgeries;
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
    this.fifthFormGroup?.get('closedDay')?.setValue(day);
    this.resetDays();
    this.selectedDay = day;
  }
  
  getCircleColor(day: string): string {
    return this.selectedDay === day ? 'red' : 'green';
  }
  

  resetImage(index: number): void {
    this.selectedImages[index] = '';
    this.SixthFormGroup.get('imageUpload' + index)?.setValue('');
    this.showUploadResetButtons[index] = false;
  }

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

    this.businessService.uploadImage(imageData, body).subscribe(response => {
      this.uploading[index] = false;
      this.showUploadResetButtons[index] = false;
    }, error => {
      console.error('Error uploading image:', error);
      this.uploading[index] = false;
    }).add(() => {
      this.uploadInProgress = false;
    });
  }onFileSelected(event: any, index: number) {
    const file: File = event.target.files[0];
  
    if (file) {
      const reader = new FileReader();
      reader.onload = (e: any) => {
        this.selectedImages[index] = e.target.result;
        this.showUploadResetButtons[index] = true;
        this.imageUploadStatus[index] = true; // Mark image as selected
      };
      reader.readAsDataURL(file);
    }
  }
  
  // Modify onSubmitStep6 method
  onSubmitStep6() {
    // Check if all images are uploaded before proceeding
    // if (!this.areAllImagesUploaded()) {
    //   alert("Please upload all images first.");
    //   return;
    // }
  
    // Upload images
    for (const key in this.selectedImages) {
      if (this.selectedImages.hasOwnProperty(key)) {
        const imageData = this.selectedImages[key];
  
        const body = {
          body: {
            "s3BucketName": "s3hospitalbucket",
            "folderName": "hospital_info",
            "fileName": "image",
            "base64Url": ""
          }
        };
  
        this.businessService.uploadImage(imageData, body).subscribe(response => {
          console.log('Image uploaded successfully:', response);
        }, error => {
          console.error('Error uploading image:', error);
        });
      }
    }
    // if (this.areAllFormControlsValid()) {
     
    //   console.log("First Form Group Data:", this.firstFormGroup.value);
    //   console.log("Second Form Group Data:", this.secondFormGroup.value);
    //   console.log("Third Form Group Data:", this.thirdFormGroup.value);
    //   console.log("Fourth Form Group Data:", this.fourthFormGroup.value);
    //   console.log("Fifth Form Group Data:", this.fifthFormGroup.value);
    //   console.log("Sixth Form Group Data:", this.SixthFormGroup.value);
  
   
    //   alert("Form submitted successfully!");
    // } else {
     
    //   console.log("Please fill out all the form fields.");
    // }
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
    const sixthFormValid = this.SixthFormGroup.valid;
  
    return firstFormValid && secondFormValid && thirdFormValid && fourthFormValid && fifthFormValid && sixthFormValid;
  }
  



  submitFormData() {
    console.log('First Form Group:', this.firstFormGroup.value);
    console.log('Second Form Group:', this.secondFormGroup.value);
    console.log('Third Form Group:', this.thirdFormGroup.value);
    console.log('Fourth Form Group:', this.fourthFormGroup.value);
    console.log('Fifth Form Group:', this.fifthFormGroup.value);
    console.log('Sixth Form Group:', this.SixthFormGroup.value);
  
  
  }
  
  resetForm() {
    this.firstFormGroup.reset();
    this.secondFormGroup.reset();
    this.thirdFormGroup.reset();
  }
}
