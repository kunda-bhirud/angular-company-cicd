import { Component, OnInit } from '@angular/core';
import { BeautySpaService } from '../../services/beauty-spa.service';

@Component({
  selector: 'app-beauty-spa-list',
  templateUrl: './beauty-spa-list.component.html',
  styleUrls: ['./beauty-spa-list.component.css']
})
export class BeautySpaListComponent implements OnInit {
  beautySpaList: any;

  constructor(private beautySpaService: BeautySpaService) { }

  ngOnInit(): void {
    const storedData = localStorage.getItem('beautySpaList');
    if (storedData) {
      // Data found in localStorage, parse and use it
      this.beautySpaList = JSON.parse(storedData);
    } else {
      // Data not found in localStorage, fetch from API
      this.getBeautySpa();
    }
  }

  getBeautySpa(): void {
    this.beautySpaService.getbeautySpa().subscribe( 
      (data: any) => { // Specify the type for 'data'
        this.beautySpaList = data.body;
        console.log(data.body);
        localStorage.setItem('beautySpaList', JSON.stringify(this.beautySpaList));
      },
      (error: any) => {
        console.error('Error fetching beauty spas:', error);
      }
    );
  }

  images: string[] = [
    '../../../../../assets/beautyspa-coverimg.jpg',
  ];
}
