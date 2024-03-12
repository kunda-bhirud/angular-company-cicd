import { Component } from '@angular/core';
import { SalonService } from '../../services/salon.service';

@Component({
  selector: 'app-salon-list',
  templateUrl: './salon-list.component.html',
  styleUrls: ['./salon-list.component.css']
})
export class SalonListComponent {
  salonList: any;
  constructor(private salonService: SalonService) { }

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

  images: string[] = [
    '../../../../../assets/salon-cover.jpg'
  ];
}
