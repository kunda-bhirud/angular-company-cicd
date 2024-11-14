import { Component, OnInit, ChangeDetectorRef, TemplateRef, ViewChild } from '@angular/core';
import { RestaurantService } from '../../services/restaurant.service';
import { Router } from '@angular/router';
import { MatDialog } from '@angular/material/dialog';

import { UserType,ApiResponse } from '../../restaurant-interface';

@Component({
  selector: 'app-restaurant-home',
  templateUrl: './restaurant-home.component.html',
  styleUrls: ['./restaurant-home.component.css'] 
})
export class RestaurantHomeComponent implements OnInit {
  filterData = { searchTerm: '', category: '' };
  restaurantList: ReadonlyArray<UserType> = [];  // Make this immutable
  originalRestaurantList: ReadonlyArray<UserType> = [];  // Make this immutable
  showSearchCategory: boolean = false;
  loading: boolean = true; 

  /** Template reference for the error dialog component. */
  @ViewChild('errorDialog') errorDialog!: TemplateRef<string>;
  errorMessage: string = '';

  constructor(
    private restaurantService: RestaurantService, 
    private router: Router,
    private cdr: ChangeDetectorRef,
    public dialog: MatDialog
  ) {}

  /** Lifecycle hook that initializes component data */
  ngOnInit(): void {
    this.getRestaurantSpecialization();
  }
 
 /**
   * Fetches restaurant specialization data. First checks local storage,
   * if not present, fetches from the server.
   */
  getRestaurantSpecialization(): void {
    this.loading = true; // Start the spinner before checking local storage
    const cachedRestaurant = localStorage.getItem('restaurantData');
    if (cachedRestaurant) {
      this.restaurantList = JSON.parse(cachedRestaurant) as UserType[];
      this.originalRestaurantList = this.restaurantList;
      this.loading = false; // Stop the spinner since data is already available
      this.cdr.detectChanges(); // Update the view
    } else {
      this.fetchRestaurantSpecializationFromServer(); // Fetch from server if data is not in local storage
    }
  }
  
 /**
   * Fetches restaurant specialization data from the server and caches it locally.
   * Displays an error dialog if no data is found or an error occurs.
   */
  fetchRestaurantSpecializationFromServer(): void {
    this.loading = true; // Ensure the spinner is running while fetching
    this.cdr.detectChanges();
    this.restaurantService.getRestaurantSpecialization().subscribe(
      (data: ApiResponse) => {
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
      (error: string) => {
        console.error('Error fetching restaurant specialization:', error);
        this.showErrorDialog('Error fetching data');
        this.loading = false; // Stop the spinner on error
        this.cdr.detectChanges();
      }
    );
  }
  
    /**
   * Filters the restaurant list based on the search term entered by the user.
   */
  filterRestaurant(): void {
    if (this.filterData.searchTerm.trim() !== '') {
      this.restaurantList = this.originalRestaurantList.filter((restaurant: UserType) =>
        restaurant.name.toLowerCase().includes(this.filterData.searchTerm.toLowerCase())
      );
      this.showSearchCategory = true;
    } else {
      this.restaurantList = this.originalRestaurantList;
      this.showSearchCategory = false;
    }
    this.cdr.detectChanges();
  }

   /**
   * Updates the search term in the filterData and calls the filter method.
   * @param searchValue The search term entered by the user.
   */
  onSearchServiceEntered(searchValue: string): void {
    this.filterData.searchTerm = searchValue.toLowerCase();
    this.filterRestaurant();
  }
  
 /**
   * Navigates to the restaurant list page based on the selected specialization ID.
   * @param specialization_id The ID of the restaurant specialization to load.
   */
  loadRestaurant(specialization_id: number): void {
    this.router.navigate(['/restaurant-list', specialization_id]); 
  }

  /**
   * Opens the error dialog with the specified error message.
   * @param message The error message to display in the dialog.
   */
  showErrorDialog(message: string): void {
    this.loading = false; // Hide spinner
    this.cdr.detectChanges();
    this.errorMessage = message;
    this.dialog.open(this.errorDialog);
  }

  /** Closes all open error dialogs */
  closeErrorDialog(): void {
    this.dialog.closeAll();
  }

  /** Array of image paths for restaurant images displayed on the home page */
  images: ReadonlyArray<string> = Object.freeze([  // Freezing array to make it immutable
    '../../../../../assets/restaurant.jpeg'
  ]);
}