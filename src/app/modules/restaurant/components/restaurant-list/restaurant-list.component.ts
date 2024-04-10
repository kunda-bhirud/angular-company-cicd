import { Component, OnInit } from '@angular/core';
import { RestaurantService } from '../../services/restaurant.service';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-restaurant-list',
  templateUrl: './restaurant-list.component.html',
  styleUrls: ['./restaurant-list.component.css']
})
export class RestaurantListComponent implements OnInit {
  specializationId: any;
  restaurantList: any[] = []; // Initialize as an array
  restaurant: any;
  images: any;

  constructor(
    private restaurantService: RestaurantService,
    private route: ActivatedRoute // Inject ActivatedRoute here
  ) { }

  ngOnInit(): void {
    this.route.paramMap.subscribe((params: { get: (arg0: string) => any; }) => {
      this.specializationId = params.get('specializationId');
      if (this.specializationId) {
        this.getRestaurantSpecialization(parseInt(this.specializationId));
      } else {
        this.getRestaurantData();
      }
    });
  }

  getRestaurantData(): void {
    this.restaurantService.getRestaurantData().subscribe(
      data => {
        this.restaurantList = data;
        localStorage.setItem('restaurantData', JSON.stringify(this.restaurantList));
        console.log('Restaurant List:', this.restaurantList);
      },
      error => {
        console.error('Error fetching restaurant data:', error);
      }
    );
  }

  getRestaurantSpecialization(specializationId: number): void {
    this.restaurantService.getRestaurantSpecialization(specializationId).subscribe(
      data => {
        this.restaurantList = data.body;
        console.log('Restaurant by specialization:', this.restaurantList);
      },
      error => {
        console.error('Error fetching restaurant by specialization:', error);
      }
    );
  }
}
