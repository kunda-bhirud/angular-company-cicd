import { Component } from '@angular/core';
import { SalonService } from '../../services/salon.service';
import { ActivatedRoute, Router } from '@angular/router';

@Component({
  selector: 'app-salon-home',
  templateUrl: './salon-home.component.html',
  styleUrls: ['./salon-home.component.css']
})
export class SalonHomeComponent {
  salonList: any;
  constructor(private route: ActivatedRoute,private salonService: SalonService,private router: Router) { }

  ngOnInit(): void {
    const storedData = localStorage.getItem('salonList');
    if (storedData) {
      this.salonList = JSON.parse(storedData);
    } else {
      this.getSalon();
    }
  }

  getSalon(): void {
    this.salonService.getSalon().subscribe( 
      (data: any) => { 
        this.salonList = data.body;
        console.log(data.body);
        localStorage.setItem('salonList', JSON.stringify(this.salonList));
      },
      (error: any) => {
        console.error('Error fetching beauty salon:', error);
      }
    );
  }
  loadsalon(specializationId: any): void {
    console.log("Loading beautyspa for specialization ID:", specializationId);
    this.salonService.getSalonSpecialization(specializationId).subscribe(
      (data: any) => {       
        console.log("salon loaded", data);
        this.router.navigate(['/salonlist', specializationId]); // Ensure the route is defined correctly
      },
      (error: any) => {
        console.error('Error fetching beauty spas by specialization:', error);
      }
    );
  }

  images: string[] = [
    '../../../../../assets/salon-cover.jpg'
  ];
}
