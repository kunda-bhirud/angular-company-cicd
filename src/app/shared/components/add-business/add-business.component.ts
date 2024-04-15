import { Component, OnInit, TemplateRef, ViewChild } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { MatStepper } from '@angular/material/stepper';

@Component({
  selector: 'app-add-business',
  templateUrl: './add-business.component.html',
  styleUrls: ['./add-business.component.css']
})
export class AddBusinessComponent implements OnInit {

  imageUrls: string[] = [
    "https://media.licdn.com/dms/image/D4D12AQFppsjYiP_lgw/article-cover_image-shrink_720_1280/0/1690048500985?e=2147483647&v=beta&t=nbOrLXneUWVt5E9AgvmtLMHfuslbi6Ixy802yjcsHeM",
  ];
  

  @ViewChild('stepper') stepper!: MatStepper;
  form: any;
selectModule: any;

  firstFormGroup: FormGroup;
  secondFormGroup: FormGroup;
  thirdFormGroup: FormGroup;
  fourthFormGroup: FormGroup;
  fifthFormGroup: FormGroup;
  SixthFormGroup: FormGroup;
  seventhFormGroup: FormGroup;

  consultationFees: number = 0;
  modeOfPayment: string = '';
  formGroup!: FormGroup<any>;
  selectedModule: string = '';
selectedModuleIndex: any;
restaurantFields: any;
  


  constructor(private _formBuilder: FormBuilder) {
    this.firstFormGroup = this._formBuilder.group({
      businessName: ['', Validators.required],
      category: ['', Validators.required],
      pincode: ['', Validators.required],
      blockNumberBuildingName: ['', Validators.required],
      streetColonyName: ['', Validators.required],
      area: ['', Validators.required],
      landmark: ['', Validators.required],
      city: ['', Validators.required]
    });

    this.secondFormGroup = this._formBuilder.group({
      contactPersonName: ['', Validators.required],
      mobileNumber: ['', Validators.required], // Assuming this is for mobile number
      whatsappNumber: ['', Validators.required]
    });

    // this.secondFormGroup.get('mobileNumber')!.valueChanges.subscribe((value) => {
    //   this.secondFormGroup.patchValue({
    //     whatsappNumber: value // Set WhatsApp number same as mobile number
    //   });})

    // Subscribe to changes in the mobileNumber field and update the whatsappNumber field accordingly
    this.secondFormGroup.get('mobileNumber')!.valueChanges.subscribe((value) => {
      this.secondFormGroup.get('whatsappNumber')!.setValue(value);
    });

    this.thirdFormGroup = this._formBuilder.group({
      doctorName: ['', Validators.required],
      qualification: ['', Validators.required],
      experience: ['', Validators.required],
      serviceName: ['', Validators.required],
      contactNumber: ['', Validators.required]
    });

    this.fourthFormGroup = this._formBuilder.group({
      restaurantField1: ['', Validators.required],
      restaurantField2: ['', Validators.required],
    });
    this.fifthFormGroup = this._formBuilder.group({
      closedDay: ['', Validators.required],
      openAtHour: ['', Validators.required],
      openAtPeriod: ['', Validators.required],
      closeAtHour: ['', Validators.required],
      closeAtPeriod: ['', Validators.required]
    });

    this.SixthFormGroup = this._formBuilder.group({
      consultationFees: ['', Validators.required],
      modeOfPayment: ['', Validators.required]
    });

    this.seventhFormGroup = this._formBuilder.group({

    });
     // Set initial selected module index
     this.selectedModuleIndex = 0;
  }

  ngOnInit() {
    // Initialization logic here
    console.log("select Module", this.selectedModule)
  }

  onModuleSelect(module: string){
    console.log('onModuleSelect function called with module:', module);
    this.selectedModule = module;
    this.updateStep4FormGroup();

    // this.selectedModule = module;
    // this.updateStep4FormGroup();
    // this.selectedModuleIndex = this.getSelectedModuleIndex(module);
  
    // Set the selectedModuleIndex based on the selected module
    if (module === 'doctor') {
      this.selectedModuleIndex = 2; // Assuming doctor is the third step
    } else if (module === 'restaurant') {
      this.selectedModuleIndex = 3; // Assuming restaurant is the fourth step
    } else if (module === 'beauty-spa') {
      this.selectedModuleIndex = 4; // Assuming beauty-spa is the fifth step
    }
    console.log('Selected module:', this.selectedModule);
  }
  
  private updateStep4FormGroup() {
    this.fourthFormGroup.clearValidators();
    this.fourthFormGroup.reset();
  
    if (this.selectedModule === 'doctor') {
      this.fourthFormGroup = this._formBuilder.group({
        Treatment: ['', Validators.required],
        Surgeries: ['', Validators.required],
        facilities: ['', Validators.required]
      });
    } else if (this.selectedModule === 'restaurant') {
      this.fourthFormGroup = this._formBuilder.group({
        restaurantField1: ['', Validators.required],
        restaurantField2: ['', Validators.required],
      });
    } else if (this.selectedModule === 'beauty-spa') {
      this.fourthFormGroup = this._formBuilder.group({
        beautySpaField1: ['', Validators.required],
        beautySpaField2: ['', Validators.required]
      });
    }
  }

  // private getSelectedModuleIndex(module: string): number {
  //   // Define logic to get index based on selected module
  //   switch (module) {
  //     case 'doctor':
  //       return 2; // Assuming doctor is the third step
  //     case 'restaurant':
  //       return 3; // Assuming restaurant is the fourth step
  //     case 'beauty-spa':
  //       return 4; // Assuming beauty-spa is the fifth step
  //     default:
  //       return 0; // Default to the first step if module is not recognized
  //   }
  // }
  
  
  
  
  onFileSelected(event: any) {
    // File selection logic
  }

  uploadImage() {
    // Image upload logic
  }

  onSubmitStep1() {
    // Step 1 form submission logic
  }

  onSubmitStep2() {
    // Step 2 form submission logic
  }

  onSubmitStep3() {
    // Step 3 form submission logic
  }

  onSubmitStep4() {
    // Step 4 form submission logic
  }

  onSubmitStep5() {
    // Step 5 form submission logic
  }

  onSubmitStep6() {
    // Step 6 form submission logic
  }

  onSubmitStep7() {
    // Step 7 form submission logic
    this.printFormData();
  }

  private printFormData() {
    const formDataArray = [
      this.firstFormGroup.value,
      this.secondFormGroup.value,
      this.thirdFormGroup.value,
      this.fourthFormGroup.value,
      this.fifthFormGroup.value,
      this.SixthFormGroup.value,
      this.seventhFormGroup.value
    ];

    console.log('Form Data Array:', formDataArray);
  }

  resetForm() {
    this.firstFormGroup.reset();
    this.secondFormGroup.reset();
    this.thirdFormGroup.reset();
    this.fourthFormGroup.reset();
    this.fifthFormGroup.reset();
    this.SixthFormGroup.reset();
    this.seventhFormGroup.reset();
  
    if (this.stepper) {
      this.stepper.selectedIndex = 0; // Reset stepper index to 0
    }
  }
  


}