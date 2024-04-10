import { Component } from '@angular/core';
import { SalonService } from '../../services/salon.service';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-salon-list',
  templateUrl: './salon-list.component.html',
  styleUrls: ['./salon-list.component.css']
})
export class SalonListComponent {
  specializationId: any;
  salonslist: any[] = []; 
// salon: any;

  constructor(private route: ActivatedRoute, private SalonService: SalonService) { }

  ngOnInit(): void {
    this.route.paramMap.subscribe(params => {
      this.specializationId = params.get('specializationId');
      if (this.specializationId) {
        this.getSalonSpecialization(parseInt(this.specializationId));
      } else {
        this.getSalon(); 
      }
    });
  }

  getSalonSpecialization(specializationId: number): void {
    this.SalonService.getSalonSpecialization(specializationId).subscribe(
      (data: any) => {
        this.salonslist = data.body;
        localStorage.setItem('salonSpecialization_' + specializationId, JSON.stringify(this.salonslist));
        console.log('salon List:', this.salonslist);
      },
      (error: any) => {
        console.error('Error fetching beauty spa data:', error);
      }
    );
  }

  getSalon(): void {
    this.SalonService.getSalon().subscribe(
      (data: any) => {
        this.salonslist = data.body;
        localStorage.setItem('salonData', JSON.stringify(this.salonslist));
        console.log('salon:', this.salonslist);
      },
      (error: any) => {
        console.error('Error fetching beauty spa data:', error);
      }
    );
  }
}
