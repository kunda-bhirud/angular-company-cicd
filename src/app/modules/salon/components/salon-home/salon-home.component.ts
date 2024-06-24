import { ChangeDetectorRef, Component } from '@angular/core';
import { SalonService } from '../../services/salon.service';
import { ActivatedRoute, Router } from '@angular/router';

@Component({
  selector: 'app-salon-home',
  templateUrl: './salon-home.component.html',
  styleUrls: ['./salon-home.component.css']
})
export class SalonHomeComponent {
  salonList: any;
  loading: boolean = true; // Use this flag for showing spinner
originalSalonList: any;
  constructor(private route: ActivatedRoute,
    private salonService: SalonService,
    private router: Router,
    private cdr: ChangeDetectorRef) { }

    ngOnInit(): void {
      const storedData = localStorage.getItem('salonList');
      if (storedData) {
        try {
          this.salonList = JSON.parse(storedData);
        } catch (e) {
          console.error('Error parsing salonList from localStorage:', e);
          this.salonList = [];
        }
      } else {
        this.getSalon();
      }
    }
    
    getSalon(): void {
      const cachedSalon = localStorage.getItem('salonData');
      if (cachedSalon) {
        try {
          this.salonList = JSON.parse(cachedSalon);
          this.originalSalonList = this.salonList;
          this.loading = false; // Hide spinner since data is already cached
          this.cdr.detectChanges();
        } catch (e) {
          console.error('Error parsing salonData from localStorage:', e);
          this.fetchSalonFromServer();
        }
      } else {
        this.fetchSalonFromServer();
      }
    }
    

  fetchSalonFromServer(): void {
    this.loading = true; // Show spinner while fetching from server
    this.cdr.detectChanges();
    this.salonService.getSalon().subscribe(
      data => {
        this.salonList = data.body;
        this.originalSalonList = data.body;
        console.log('Salon data fetched:', this.salonList);
        localStorage.setItem('salonData', JSON.stringify(this.salonList)); // Correct casing in localStorage key
        this.loading = false; // Hide spinner after data is fetched
        this.cdr.detectChanges();
      },
      error => {
        console.error('Error fetching restaurants:', error);
        this.loading = false; // Hide spinner on error as well
        this.cdr.detectChanges();
      }
    );
  }

 
  loadsalon(specializationId: any): void {
    console.log("Loading beautyspa for specialization ID:", specializationId);
    this.salonService.getSalonSpecialization(specializationId).subscribe(
      (data: any) => {       
        console.log("salon loaded", data);
        this.router.navigate(['/salonlist', specializationId]); 
      },
      (error: any) => {
        console.error('Error fetching beauty spas by specialization:', error);
      }
    );
  }

  images: string[] = [
    '../../../../../assets/salon.jpeg'
  ];
}
