import { Component } from '@angular/core';
import { BeautySpaService } from '../../services/beauty-spa.service';
import { ActivatedRoute, Router } from '@angular/router';

@Component({
  selector: 'app-beauty-spa-home',
  templateUrl: './beauty-spa-home.component.html',
  styleUrls: ['./beauty-spa-home.component.css']
})
export class BeautySpaHomeComponent {
  beautySpaList: any;

  constructor(private route: ActivatedRoute, private router: Router, private beautySpaService: BeautySpaService) { }

  ngOnInit(): void {
    const storedData = localStorage.getItem('beautySpaList');
    if (storedData) {
      this.beautySpaList = JSON.parse(storedData);
    } else {
      this.getBeautySpaData();
    }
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
    'https://e0.pxfuel.com/wallpapers/890/428/desktop-wallpaper-skin-care-beauty-products.jpg',
  ];
}
