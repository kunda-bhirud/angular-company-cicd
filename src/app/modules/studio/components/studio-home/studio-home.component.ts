import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-studio-home',
  standalone: true,
  imports: [],
  templateUrl: './studio-home.component.html',
  styleUrl: './studio-home.component.css'
})
export class StudioHomeComponent {

  constructor(
    private router: Router 
  ) { }

  negivateStudioListPage( specialization_id : number)
  {
    this.router.navigate(['/studio-list',specialization_id])
  }
}
