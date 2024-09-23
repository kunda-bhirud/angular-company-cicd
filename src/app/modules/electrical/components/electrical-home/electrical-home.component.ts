import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { ReactiveFormsModule } from '@angular/forms';

@Component({
  selector: 'app-electrical-home',
  standalone: true,
  imports: [CommonModule,
    ReactiveFormsModule,],
  templateUrl: './electrical-home.component.html',
  styleUrl: './electrical-home.component.css'
})
export class ElectricalHomeComponent {

}
