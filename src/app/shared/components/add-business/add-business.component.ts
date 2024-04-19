import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormControl, FormGroup, Validators } from '@angular/forms';
import { AddBusinessService } from './service/add-business.service';

@Component({
  selector: 'app-add-business',
  templateUrl: './add-business.component.html',
  styleUrls: ['./add-business.component.css']
})
export class AddBusinessComponent implements OnInit {
  firstFormGroup!: FormGroup;
  secondFormGroup!: FormGroup;
  thirdFormGroup! : FormGroup;
  fourthFormGroup!: FormGroup;
  fifthFormGroup!: FormGroup;
  SixthFormGroup!: FormGroup;
  serviceCategories: any[] = [];
  specializationCategories: any[] = [];
  hospitalServices:  any[] = [];
  hospitalFacilities: any[]= [];
  hospitalTreatments: any[]= [];
  hospitalSurgeries: any[]= [];
  selectedSpecializationControl = new FormControl();
selectedModuleIndex: any[]= [];
selectCategory: any;
selectedImage: string | ArrayBuffer | null = null;
  uploadSuccess = false;



  constructor(private businessService: AddBusinessService, private formBuilder: FormBuilder) {}

  ngOnInit(): void {
    this.firstFormGroup = this.formBuilder.group({
      category: ['', Validators.required],
      specializationCategoryInput: ['', Validators.required],
      Specializationcategory: ['', Validators.required],
      businessName: ['', Validators.required],
      pincode: ['', Validators.required],
      blockNumberBuildingName: ['', Validators.required],
      streetColonyName: ['', Validators.required],
      area: ['', Validators.required],
      landmark: ['', Validators.required],
      State: ['', Validators.required],
      city: ['', Validators.required]
    });

    this.secondFormGroup = this.formBuilder.group({
      contactPersonName: ['', Validators.required],
      mobileNumber: ['', Validators.required],
      whatsappNumber: ['', Validators.required]
    });

    this.thirdFormGroup = this.formBuilder.group({
      doctorName: ['', Validators.required],
      qualification: ['', Validators.required],
      experience: ['', Validators.required]
    });

    this.fourthFormGroup = this.formBuilder.group({
      hospitalServices: ['', Validators.required],
      hospitalFacilities: ['', Validators.required],
      avaibleTreatments: [[]], // Set to an empty array
      availableSurgeries: ['', Validators.required],
      hospitalLatitude: ['', Validators.required],
      hospitalLongitude: ['', Validators.required],
      consultationFees: ['', Validators.required],
      modeOfPayment: ['', Validators.required],
    });
    this.fifthFormGroup = this.formBuilder.group({
      closedDay: ['', Validators.required],
      opensAt: ['', Validators.required],
      opensAtPeriod: ['', Validators.required],
      closesAt: ['', Validators.required],
      closesAtPeriod: ['', Validators.required]
    });
    this.SixthFormGroup = this.formBuilder.group({
      imageUpload: ['', Validators.required], 
    });

    
  
    this.fetchServiceCategories(); 
    this.fetchHospitalServices();
    this.fetchHospitalfacilities();
    this.fetchHospitalTreatments();
    this.fetchAvailableSurgeries();
  }

  fetchServiceCategories(): void {
    this.businessService.getMockServiceCategories().subscribe((categories: any[]) => {
      this.serviceCategories = categories;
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
  


        // Step4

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

          // step6

          onFileSelected(event: any) {
            const file: File = event.target.files[0];
            if (file) {
              const reader = new FileReader();
              reader.readAsDataURL(file);
              reader.onload = () => {
                this.selectedImage = reader.result;
                this.uploadSuccess = true; // Set upload success to true
                setTimeout(() => {
                  this.uploadSuccess = false; // Reset upload success after some time
                }, 3000); // 3000 milliseconds (3 seconds)
              };
            }
          }

          uploadImage() { }
          onSubmitStep6() {}
          resetForm() {
            this.firstFormGroup.reset();
            this.secondFormGroup.reset();
            this.thirdFormGroup.reset();
            this.fourthFormGroup.reset();
            this.fifthFormGroup.reset();
            this.SixthFormGroup.reset();
          }
}
