import { Component } from '@angular/core';

@Component({
  selector: 'app-doctorslist',
  templateUrl: './doctorslist.component.html',
  styleUrls: ['./doctorslist.component.css']
})
export class DoctorslistComponent {
  users=['neurologists','Dentists','Bones & Joints','Cardiology','Ayurvedic Doctors',
  'General Doctors','Chest Specialists','Cosmetic Surgeons','Dietitians','Dermatologists'];
}
