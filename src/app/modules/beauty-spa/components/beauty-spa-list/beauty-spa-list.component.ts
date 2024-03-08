import { Component, OnInit } from '@angular/core';
import { BeautySpaService } from '../../services/beauty-spa.service';

@Component({
  selector: 'app-beauty-spa-list',
  templateUrl: './beauty-spa-list.component.html',
  styleUrls: ['./beauty-spa-list.component.css']
})
export class BeautySpaListComponent implements OnInit {
 
  beautySpaList: any;
  
  constructor(private beautyspaService: BeautySpaService) { }
  ngOnInit(): void {
    this.getbeautySpa();
  }
  getbeautySpa(): void {
    this.beautyspaService.getbeautySpa().subscribe(
      data => {
        this.beautySpaList = data.body;
        console.log(data.body);
         
        localStorage.setItem('beautySpaList', JSON.stringify(this.beautySpaList));

      },
      error => {
        console.error('Error fetching doctors:', error);
      }
    );
  }
images: string[] = [
    
    '../../../../../assets/beautyspa-coverimg.jpg',
  ];

}

