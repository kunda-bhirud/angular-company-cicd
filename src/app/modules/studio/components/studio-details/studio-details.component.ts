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
advertising: any;
parseServices(arg0: any): any {
throw new Error('Method not implemented.');
}
  studioDetails: any;
  studioDetailsId: number = 1; // You can change this as needed
  
  error: string | null = null;
  loading: boolean = true; 

  constructor(private studioService: StudioService) {}
  ngOnInit(): void {
    this.fetchStudioDetails();
  }
  fetchStudioDetails(): void {
    this.loading = true; 
    
    this.studioService.getStudioDetails(this.studioDetailsId).subscribe(
      (data: any) => {
        this.studioDetails = data.body[0]; // Assuming the API response structure
        this.loading = false;
      },
      (error: any) => {
        this.error = 'Failed to fetch studio details';
        console.error(error);
        this.loading = false;
       
      }
    );
  }
}