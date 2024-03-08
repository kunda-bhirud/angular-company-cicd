
import { Component } from '@angular/core';
import {FormGroup,  FormControl, Validators } from '@angular/forms';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-add-business-component',
  templateUrl: './add-business-component.component.html',
  styleUrls: ['./add-business-component.component.css']
})
export class AddBusinessComponent {

    businessform = new FormGroup({
      companyName: new FormControl('', [Validators.required]),
      ownerName: new FormControl('',  [Validators.required]),
      mobileNumber: new FormControl('', [Validators.required,  Validators.maxLength(10), Validators.minLength(10)]),
      emailAddress: new FormControl('', [Validators.required, Validators.email]),
      openingTime: new FormControl('', [Validators.required]),
      closingTime: new FormControl('', [Validators.required]),
    })

   
    onSubmit(){
      console.log(this.businessform.value);

      this.alertWithSuccess();
     
      // this.businessform.reset();
      
    }
    alertWithSuccess() {
      Swal.fire("Thank You...", 'Business registered successfully4', 'success').then(() => {
        this.businessform.reset();
      });
    }
}
