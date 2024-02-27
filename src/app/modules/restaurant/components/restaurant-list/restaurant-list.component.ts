import { Component } from '@angular/core';

@Component({
  selector: 'app-restaurant-list',
  templateUrl: './restaurant-list.component.html',
  styleUrls: ['./restaurant-list.component.css']
})
export class RestaurantListComponent {
  restaurantList : string[] = [
    'Arabic Restaurants',
    'Awadhi Restaurants',
    'Biryani Restaurants',
    'Barbeque Restaurants',
    'Bihari Restaurants',
    'Breakfast Restaurants',
    'Cake Shops',
    'Chinese Restaurants',
    'Continental Restaurants',
    'Desserts',
    'Dhaba Restaurants',
    'Diet Food Restaurants',
    'Fusion Restaurants',
    'Grill Restaurants',
    'Gujarati Restaurants',
    'Gujarati Thali Restaurants',
    'Halal Restaurants',
    'Indian Restaurants',
    'Jain Restaurants',
    'Kashmiri Restaurants',
    'Lounge Restaurants',
    'Maharastrian Restaurants',
    'Mandi Restaurants',
    'NightClubs',
    'Hyderabadi Restaurants',
    'Kabab Restaurants',
    'Lucknowi Restaurants',
    'Maharastrian Thali Restaurants',
    'Mughlai Restaurants',
    'Non Veg Restaurants',
    'Kolhapuri Restaurants',
    'Lunch Buffet Restaurants',
    'Malwani Restaurants',
    'Multicuisine Restaurants',
    'Non Veg Thali Restaurants',
    'North Indian Restaurants',
    'Pan Asian Restaurants',
    'Panjabi Restaurants',
    'Panjabi Thali Restaurants',
    'Pure Veg Restaurants',
  ];
  images: string[] = [
    '../../../../../assets/restaurant-cover-img.jpg',
    
  ];
restaurant: any;
}
