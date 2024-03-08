import { Component, OnInit } from '@angular/core';
import { RestaurantService } from '../../services/restaurant.service';

@Component({
  selector: 'app-restaurant-list',
  templateUrl: './restaurant-list.component.html',
  styleUrls: ['./restaurant-list.component.css']
})
export class RestaurantListComponent implements OnInit{

  restaurantList: any;

  constructor(private restaurantService: RestaurantService) { }
  
  ngOnInit(): void {
    this.getrestaurant();
  }
  getrestaurant(): void {
    this.restaurantService.getrestaurant().subscribe(
      data => {
        this.restaurantList = data.body;
        console.log(data.body);

        localStorage.setItem('restaurantList', JSON.stringify(this.restaurantList));


      },
      error => {
        console.error('Error fetching doctors:', error);
      }
    );
  }
  images: string[] = [
    '../../../../../assets/restaurant-coverimg.jpg' 
   ];
}
