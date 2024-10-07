import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-studio-list',
  standalone: true,
  imports: [],
  templateUrl: './studio-list.component.html',
  styleUrl: './studio-list.component.css'
})
export class StudioListComponent {

  constructor(
    private router: Router 
  ) { }

  negivateStudioDetailsPage( id : number)
  {
    this.router.navigate(['/studio-details', id])
  }
}
