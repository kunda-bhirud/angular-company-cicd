import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
@Component({
  selector: 'app-plywood-home',
  standalone: true,
  imports: [],
  templateUrl: './plywood-home.component.html',
  styleUrl: './plywood-home.component.css'
})
export class PlywoodHomeComponent {
  router: any;
  navigateToPlywoodList(): void {
    this.router.navigate(['/plywood-list']);
   
  }
}
