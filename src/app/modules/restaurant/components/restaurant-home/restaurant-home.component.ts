import { Component } from '@angular/core';
import { RestaurantService } from '../../services/restaurant.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-restaurant-home',
  templateUrl: './restaurant-home.component.html',
  styleUrls: ['./restaurant-home.component.css']
})
export class RestaurantHomeComponent {
  filterData = { searchTerm: '', category: '' };
  restaurantList: any; // Initialize restaurantList as an array
  showSearchCategory: boolean = false;
  restaurant: any;
  showRestaurantLoading: boolean = true;
showLoading: boolean= true;

  constructor(private restaurantService: RestaurantService, private router: Router) {}

  ngOnInit(): void {
    this.getRestaurantData();
    this.showLoading = false; 
  }

  getRestaurantData(): void {
    // Call the service method to fetch restaurant data
    this.restaurantService.getRestaurantData().subscribe(
      (response: any) => {
        // Check if the response body contains an array
        if (Array.isArray(response.body)) {
          this.restaurantList = response.body;
          // Hide the loading overlay when data is successfully fetched
          this.showLoading = false;
        } else {
          console.error('Received data is not an array:', response.body);
          // Handle the case when data is not an array, such as displaying an error message
          // or setting a default value for restaurantList
          this.showLoading = false; // Also hide loading overlay in case of error
        }
      },
      (error: any) => {
        console.error('Error fetching restaurant data:', error);
        this.showLoading = false; // Hide the loading overlay on error
      }
    );
  }

  filterDoctors(): void {
    if (this.filterData.searchTerm.trim() !== '') {
      this.restaurantList= this.restaurantList.filter((restaurant: { name: string }) =>
        restaurant.name.toLowerCase().includes(this.filterData.searchTerm.toLowerCase())
      );
      this.showSearchCategory = true;
    } else {
      this.restaurantList = this.restaurantList;
      this.showSearchCategory = false;
    }
  }

  onSearchServiceEntered(searchvalue: string): void {
    this.filterData.searchTerm = searchvalue.toLowerCase(); 
    this.filterDoctors();
  }
  loadRestaurants(specializationId: any): void {
    console.log("Loading restaurants for specialization ID:", specializationId);
    this.restaurantService.getRestaurantSpecialization(specializationId).subscribe(
      (data: any) => {       
        console.log("Fetched restaurant data:", data);
        // Navigate to the 'restaurantlist' route with the 'specializationId' parameter
        this.router.navigate(['/restaurantlist', specializationId]);
      },
      (error: any) => {
        console.error('Error fetching restaurants:', error);
      }
    );
  }
  
  
  
  
  
  
  

  images: string[] = [
    '../../../../../assets/restaurant.jpeg'
  ];
}
