import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { ReactiveFormsModule } from '@angular/forms';
import { Router } from '@angular/router';


@Component({
  selector: 'app-electrical-home',
  standalone: true,
  imports: [CommonModule,
    ReactiveFormsModule,],
  templateUrl: './electrical-home.component.html',
  styleUrl: './electrical-home.component.css'
})
export class ElectricalHomeComponent {
  constructor(private router: Router) { }
  navigateToElectricalList(specializationId: number): void {
    this.router.navigate(['/electrical-list', specializationId]);
  }

}
