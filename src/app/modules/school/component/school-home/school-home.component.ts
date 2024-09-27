import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-school-home',
  standalone: true,
  imports: [],
  templateUrl: './school-home.component.html',
  styleUrl: './school-home.component.css'
})
export class SchoolHomeComponent {
 
  constructor(private router:Router){
    
  }
  navigateToSchoolList(specializationId: string): void {
    this.router.navigate(['/school-list', specializationId]);
  }

}
