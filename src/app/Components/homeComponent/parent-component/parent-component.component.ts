import { Component } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';

@Component({
  selector: 'app-parent',
  templateUrl: './parent-component.component.html',
  styleUrls: ['./parent-component.component.css']
})
export class ParentComponent {

  images: { id: number, url: string, name: string }[] = [
    { id: 1, url: 'assets/Medical-TeamIcon.png', name: 'Doctors' },
    { id: 2, url: 'assets/EngineerIcon.png', name: 'Engineers' },
    { id: 3, url: 'assets/Medical-TeamIcon.png', name: 'Advocate' },
    { id: 4, url: 'assets/EngineerIcon.png', name: 'Engineers' },
    { id: 5, url: 'assets/EngineerIcon.png', name: 'Engineers' },
    { id: 6, url: 'assets/Medical-TeamIcon.png', name: 'Doctors' },
    { id: 7, url: 'assets/EngineerIcon.png', name: 'Engineers' },
    { id: 8, url: 'assets/Medical-TeamIcon.png', name: 'Doctors' },
  ];

  constructor(private router: Router, private route: ActivatedRoute) { }

  navigateToDetails(imageId: number): void {
    if ([1, 6, 8].includes(imageId)) {
      this.router.navigate(['/details'], {
        queryParams: { type: 'doctor', id: imageId.toString() },
      });
    } else if ([3].includes(imageId)) {
      this.router.navigate(['/details'], {
        queryParams: { type: 'advocate', id: imageId.toString() },
      });
    } else {
      this.router.navigate(['/details'], {
        queryParams: { type: 'engineer', id: imageId.toString() },
      });
    }
  }
}
