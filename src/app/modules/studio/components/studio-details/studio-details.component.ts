import { Component, OnInit } from '@angular/core';
import { StudioService } from '../../services/studio.service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-studio-details',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './studio-details.component.html',
  styleUrl: './studio-details.component.css'
})
export class StudioDetailsComponent implements OnInit {
  hospitalDetails: any[] = [];

  constructor(private studioService: StudioService) {}


  ngOnInit(): void {
    this.hospitalDetails = this.studioService.getHospitalDetails();
  }


  parseServices(servicesString: string | undefined): string[] {
    if (!servicesString) return [];
    return servicesString.split(',').map(service => service.trim());
  }

  
}