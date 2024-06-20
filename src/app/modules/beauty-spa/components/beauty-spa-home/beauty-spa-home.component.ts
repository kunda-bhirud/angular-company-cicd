import { ChangeDetectorRef, Component } from '@angular/core';
import { BeautySpaService } from '../../services/beauty-spa.service';
import { ActivatedRoute, Router } from '@angular/router';

@Component({
  selector: 'app-beauty-spa-home',
  templateUrl: './beauty-spa-home.component.html',
  styleUrls: ['./beauty-spa-home.component.css']
})
export class BeautySpaHomeComponent {
  beautySpaList: any;
  loading: boolean = true; // Use this flag for showing spinner
originalBeautySpaList: any;

  constructor(private route: ActivatedRoute, private router: Router, 
    private beautySpaService: BeautySpaService,
    private cdr: ChangeDetectorRef) { }

  
    ngOnInit(): void {
      this.getBeautySpa();
    }
  
  
    getBeautySpa(): void {
      const cachedBeautySpa = localStorage.getItem('beautySpaData');
      if (cachedBeautySpa) {
        this.beautySpaList = JSON.parse(cachedBeautySpa);
        this.originalBeautySpaList = this.beautySpaList;
        this.loading = false; // Hide spinner since data is already cached
        this.cdr.detectChanges();
      } else {
        this.fetchBeautySpaFromServer();
      }
    }
  
    fetchBeautySpaFromServer(): void {
      this.loading = true; // Show spinner while fetching from server
      this.cdr.detectChanges();
      this.beautySpaService.getBeautySpaData().subscribe(
        data => {
          this.beautySpaList = data.body;
          this.originalBeautySpaList = data.body;
          console.log('BeautySpa data fetched:', this.beautySpaList);
          localStorage.setItem('beautySpaData', JSON.stringify(this.beautySpaList)); // Correct casing in localStorage key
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

  getBeautySpaData(): void {
    this.beautySpaService.getBeautySpaData().subscribe( 
      (data: any) => { 
        this.beautySpaList = data.body;
        console.log(data.body);
        localStorage.setItem('beautySpaList', JSON.stringify(this.beautySpaList));
      },
      (error: any) => {
        console.error('Error fetching beauty spas:', error);
      }
    );
  }
  loadBeautySpa(specializationId: any): void {
    console.log("Loading beautyspa for specialization ID:", specializationId);
    this.beautySpaService.getBeautyspaSpecialization(specializationId).subscribe(
      (data: any) => {       
        console.log("Beauty spas loaded", data);
        this.router.navigate(['/beauty-spa-list', specializationId]); // Ensure the route is defined correctly
      },
      (error: any) => {
        console.error('Error fetching beauty spas by specialization:', error);
      }
    );
  }
 
  


  images: string[] = [
    '../../../../../assets/spa.jpeg',
  ];
}
