import { Component, OnInit, ChangeDetectorRef, TemplateRef, ViewChild } from '@angular/core';
import { RestaurantService } from '../../services/restaurant.service';
import { Router } from '@angular/router';
import { MatDialog } from '@angular/material/dialog';
import { CommonModule } from '@angular/common';
import { SearchComponent } from 'src/app/Components/searchBarComponet/search.component'; // Ensure the path is correct

@Component({
  selector: 'app-restaurant-home',
  // standalone: true, 
  // imports: [CommonModule, SearchComponent], 
  templateUrl: './restaurant-home.component.html',
  styleUrls: ['./restaurant-home.component.css'] // Fixed property name from styleUrl to styleUrls
})
export class RestaurantHomeComponent implements OnInit {
  filterData = { searchTerm: '', category: '' };
  restaurantList: any;
  originalRestaurantList: any;
  showSearchCategory: boolean = false;
  loading: boolean = true; 
  @ViewChild('errorDialog') errorDialog!: TemplateRef<any>;
  errorMessage: string = '';

  constructor(
    private restaurantService: RestaurantService, 
    private router: Router,
    private cdr: ChangeDetectorRef,
    public dialog: MatDialog
  ) {}

  ngOnInit(): void {
    this.getRestaurantSpecialization();
  }
  
  getRestaurantSpecialization(): void {
    this.loading = true; // Start the spinner before checking local storage
    const cachedRestaurant = localStorage.getItem('restaurantData');
    if (cachedRestaurant) {
      this.restaurantList = JSON.parse(cachedRestaurant);
      this.originalRestaurantList = this.restaurantList;
      this.loading = false; // Stop the spinner since data is already available
      this.cdr.detectChanges(); // Update the view
    } else {
      this.fetchRestaurantSpecializationFromServer(); // Fetch from server if data is not in local storage
    }
  }
  
  fetchRestaurantSpecializationFromServer(): void {
    this.loading = true; // Ensure the spinner is running while fetching
    this.cdr.detectChanges();
    this.restaurantService.getRestaurantSpecialization().subscribe(
      (data: any) => {
        if (data.body && data.body.length > 0) {
          this.restaurantList = data.body;
          this.originalRestaurantList = data.body;
          console.log('Restaurant data fetched:', this.restaurantList); 
          localStorage.setItem('restaurantData', JSON.stringify(this.restaurantList));
        } else {
          this.showErrorDialog('No data found');
        }
        this.loading = false; // Stop the spinner after the fetch is complete
        this.cdr.detectChanges();
      },
      (error: any) => {
        console.error('Error fetching restaurant specialization:', error);
        this.showErrorDialog('Error fetching data');
        this.loading = false; // Stop the spinner on error
        this.cdr.detectChanges();
      }
    );
  }
  
  filterRestaurant(): void {
    if (this.filterData.searchTerm.trim() !== '') {
      this.restaurantList = this.originalRestaurantList.filter((restaurant: { name: string }) =>
        restaurant.name.toLowerCase().includes(this.filterData.searchTerm.toLowerCase())
      );
      this.showSearchCategory = true;
    } else {
      this.restaurantList = this.originalRestaurantList;
      this.showSearchCategory = false;
    }
    this.cdr.detectChanges();
  }

  onSearchServiceEntered(searchValue: string): void {
    this.filterData.searchTerm = searchValue.toLowerCase();
    this.filterRestaurant();
  }
  
  loadRestaurant(specialization_id: number): void {
    this.router.navigate(['/restaurant-list', specialization_id]); 
  }

  showErrorDialog(message: string): void {
    this.loading = false; // Hide spinner
    this.cdr.detectChanges();
    this.errorMessage = message;
    this.dialog.open(this.errorDialog);
  }

  closeErrorDialog(): void {
    this.dialog.closeAll();
  }

  images: string[] = [
    '../../../../../assets/restaurant.jpeg'
  ];
}
