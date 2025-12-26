import { Component, OnInit, ChangeDetectorRef, TemplateRef, ViewChild } from '@angular/core';
import { RestaurantService } from '../../services/restaurant.service';
import { Router } from '@angular/router';
import { MatDialog } from '@angular/material/dialog';

import { UserType, ApiResponse } from '../../restaurant-interface';

@Component({
  selector: 'app-restaurant-home',
  templateUrl: './restaurant-home.component.html',
  styleUrls: ['./restaurant-home.component.css']
})
export class RestaurantHomeComponent implements OnInit {
  filterData = { searchTerm: '', category: '' };
  restaurantList: readonly UserType[] = []; // Make this immutable
  originalRestaurantList: readonly UserType[] = []; // Make this immutable
  showSearchCategory = false;
  loading = true;

  /** Template reference for the error dialog component. */
  @ViewChild('errorDialog') errorDialog!: TemplateRef<string>;
  errorMessage = '';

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
  getRestaurantSpecialization() {
    this.loading = true;
    const cachedRestaurant = localStorage.getItem('restaurantData');
    if (cachedRestaurant) {
      this.restaurantList = JSON.parse(cachedRestaurant) as UserType[];
      this.originalRestaurantList = this.restaurantList;
      this.loading = false;
      this.cdr.detectChanges();
    } else {
      this.fetchRestaurantSpecializationFromServer();
    }
  }

  /**
   * Fetches restaurant specialization data from the server and caches it locally.
   * Displays an error dialog if no data is found or an error occurs.
   */
  fetchRestaurantSpecializationFromServer() {
  this.loading = true;

  this.restaurantService.getRestaurantSpecialization().subscribe(
    (data: any) => {
      try {
        const specializations = data.body.specializations;

        if (Array.isArray(specializations)) {
          this.restaurantList = specializations;
          this.originalRestaurantList = specializations;
          localStorage.setItem('restaurantData', JSON.stringify(specializations));
        } else {
          this.showErrorDialog('Invalid data format from backend');
        }
      } finally {
        this.loading = false;
      }
    },
    () => {
      this.showErrorDialog('Error fetching data from server');
      this.loading = false;
    }
  );
}


  /**
   * Filters the restaurant list based on the search term entered by the user.
   */
  filterRestaurant() {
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
  onSearchServiceEntered(searchValue: string) {
    this.filterData.searchTerm = searchValue.toLowerCase();
    this.filterRestaurant();
  }

  /**
   * Navigates to the restaurant list page based on the selected specialization ID.
   * @param specialization_id The ID of the restaurant specialization to load.
   */
  loadRestaurant(specialization_id: number) {
    this.router.navigate(['/restaurant-list', specialization_id]);
  }

  /**
   * Opens the error dialog with the specified error message.
   * @param message The error message to display in the dialog.
   */
  showErrorDialog(message: string) {
    this.loading = false;
    this.cdr.detectChanges();
    this.errorMessage = message;
    this.dialog.open(this.errorDialog);
  }
  /**added code for thumbnail image */
handleImgError(event: any) {
    if (event?.target) {
      event.target.src = 'assets/restaurant-thumbnail.jpg';
    }
  }

  /** Closes all open error dialogs */
  closeErrorDialog() {
    this.dialog.closeAll();
  }

  /** Array of image paths for restaurant images displayed on the home page */
  images: readonly string[] = Object.freeze([
    '../../../../../assets/restaurant.jpeg'
  ]);
}
