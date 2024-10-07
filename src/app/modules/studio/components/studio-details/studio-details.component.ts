import { Component, OnInit } from '@angular/core';
import { StudioService } from '../../services/studio.service';
import { ActivatedRoute } from '@angular/router';
import { Observable } from 'rxjs';


@Component({
  selector: 'app-studio-details',
  templateUrl: './studio-details.component.html',
  styleUrls: ['./studio-details.component.css']
})

export class StudioDetailsComponent implements OnInit {
  studioDetails: any[] = []; // Assuming studioDetails is an array
  errorMessage: string = '';

  constructor(
    private studioService: StudioService,
    private route: ActivatedRoute
  ) {}
  


  ngOnInit(): void {
    const studioDetailsId = +this.route.snapshot.paramMap.get('id')!; // Use the correct parameter name
    this.loadStudioDetails(studioDetailsId);
  }


  loadStudioDetails(studioDetailsId: number): void {
    this.studioService.getStudioDetails(studioDetailsId).subscribe({
      next: (data) => {
        this.studioDetails = data; // Assuming data is an array
      },
      error: (err) => {
        this.errorMessage = 'Error loading studio details';
        this.showErrorDialog(this.errorMessage); // Assuming you have this method
      }
    });
  }

  parseServices(servicesString: string | undefined): string[] {
    if (!servicesString) return [];
    return servicesString.split(',').map(service => service.trim());
  }

  showErrorDialog(message: string): void {
    // Implement the logic to show the error dialog
    console.error(message); // For now, just log it
  }
}
  

 
