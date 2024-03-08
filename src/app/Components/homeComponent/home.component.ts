import { Component } from '@angular/core';

@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.css']
})
export class HomeComponent {
  categories = [
    { name: 'Category 1', description: 'Description of Category 1.' },
    { name: 'Category 2', description: 'Description of Category 2.' },
    { name: 'Category 3', description: 'Description of Category 3.' },
    { name: 'Category 4', description: 'Description of Category 4.' },
    { name: 'Category 5', description: 'Description of Category 5.' },
    { name: 'Category 6', description: 'Description of Category 6.' },
  ];
}
