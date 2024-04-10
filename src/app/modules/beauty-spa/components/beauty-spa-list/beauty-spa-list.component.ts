import { Component, OnInit } from '@angular/core';
import { BeautySpaService } from '../../services/beauty-spa.service';
import { ActivatedRoute } from '@angular/router';
import { Observable } from 'rxjs';

@Component({
  selector: 'app-beauty-spa-list',
  templateUrl: './beauty-spa-list.component.html',
  styleUrls: ['./beauty-spa-list.component.css']
})
export class BeautySpaListComponent implements OnInit {
  specializationId: any;
  beautySpaList: any[] = []; // Initialize as an array

  constructor(private route: ActivatedRoute, private beautySpaService: BeautySpaService) { }

  ngOnInit(): void {
    this.route.paramMap.subscribe(params => {
      this.specializationId = params.get('specializationId');
      if (this.specializationId) {
        this.getBeautyspaSpecialization(parseInt(this.specializationId));
      } else {
        this.getBeautySpaData(); 
      }
    });
  }

  getBeautyspaSpecialization(specializationId: number): void {
    this.beautySpaService.getBeautyspaSpecialization(specializationId).subscribe(
      (data: any) => {
        this.beautySpaList = data.body;
        localStorage.setItem('beautySpaSpecialization_' + specializationId, JSON.stringify(this.beautySpaList));
        console.log('Beauty Spa List:', this.beautySpaList);
      },
      (error: any) => {
        console.error('Error fetching beauty spa data:', error);
      }
    );
  }

  getBeautySpaData(): void {
    this.beautySpaService.getBeautySpaData().subscribe(
      (data: any) => {
        this.beautySpaList = data.body;
        localStorage.setItem('beautySpaData', JSON.stringify(this.beautySpaList));
        console.log('Beauty Spa data:', this.beautySpaList);
      },
      (error: any) => {
        console.error('Error fetching beauty spa data:', error);
      }
    );
  }
}
