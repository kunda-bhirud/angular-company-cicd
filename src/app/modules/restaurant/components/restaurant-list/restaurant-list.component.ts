
import { Component, OnInit } from '@angular/core';
import { RestaurantService } from '../../services/restaurant.service';

@Component({
  selector: 'app-restaurant-list',
  templateUrl: './restaurant-list.component.html',
  styleUrls: ['./restaurant-list.component.css']
})
export class RestaurantListComponent implements OnInit {

  restaurantList: any;
restaurant: any;

  constructor(private restaurantService: RestaurantService) { }

  ngOnInit(): void {
    const storedData = localStorage.getItem('restaurantList');
    if (storedData) {
      // Data found in localStorage, parse and use it
      this.restaurantList = JSON.parse(storedData);
    } else {
      // Data not found in localStorage, fetch from API
      this.getrestaurant();
    }
  }

  getrestaurant(): void {
    this.restaurantService.getrestaurant().subscribe(
      data => {
        this.restaurantList = data.body;
        console.log(data.body);
        localStorage.setItem('restaurantList', JSON.stringify(this.restaurantList));
      },
      error => {
        console.error('Error fetching restaurants:', error);
      }
    );
  }

  images: string[] = [
    '../../../../../assets/restaurant-coverimg.jpg'
  ];
}





