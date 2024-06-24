import { ChangeDetectorRef, Component, TemplateRef, ViewChild } from '@angular/core';
import { RestaurantService } from '../../services/restaurant.service';
import { Router } from '@angular/router';
import { MatDialog } from '@angular/material/dialog';

@Component({
  selector: 'app-restaurant-home',
  templateUrl: './restaurant-home.component.html',
  styleUrls: ['./restaurant-home.component.css']
})
export class RestaurantHomeComponent {
  filterData = { searchTerm: '', category: '' };
  restaurantList: any[] = [];
  showSearchCategory: boolean = false;
  loading: boolean = true;
  originalRestaurantList: any;
  @ViewChild('errorDialog') errorDialog!: TemplateRef<any>;
  errorMessage: string = '';

  constructor(
    private restaurantService: RestaurantService, 
    private router: Router,
    private cdr: ChangeDetectorRef,
    public dialog: MatDialog
  ) {}

  ngOnInit(): void {
    this.getRestaurant();
  }

  getRestaurant(): void {
    const cachedRestaurant = localStorage.getItem('restaurantData');
    if (cachedRestaurant) {
      this.restaurantList = JSON.parse(cachedRestaurant);
      this.originalRestaurantList = this.restaurantList;
      this.loading = false;
      this.cdr.detectChanges();
    } else {
      this.fetchRestaurantFromServer();
    }
  }

  fetchRestaurantFromServer(): void {
    this.loading = true;
    this.cdr.detectChanges();
    this.restaurantService.getRestaurantData().subscribe(
      data => {
        if (data.body && data.body.length > 0) {
          this.restaurantList = data.body;
          this.originalRestaurantList = data.body;
          localStorage.setItem('restaurantData', JSON.stringify(this.restaurantList));
        } else {
          this.showErrorDialog('No data found');
        }
        this.loading = false;
        this.cdr.detectChanges();
      },
      error => {
        console.error('Error fetching restaurants:', error);
        this.showErrorDialog('Error fetching data');
      }
    );
  }

  loadRestaurants(specializationId: any): void {
    this.loading = true;
    this.cdr.detectChanges();
    this.restaurantService.getRestaurantSpecialization(specializationId).subscribe(
      data => {
        if (data.body && data.body.length > 0) {
          this.loading = false;
          this.cdr.detectChanges();
          this.router.navigate(['/restaurantlist', specializationId]);
        } else {
          this.showErrorDialog('No data found');
        }
      },
      error => {
        console.error('Error fetching restaurants:', error);
        this.showErrorDialog('Error fetching data');
      }
    );
  }

  showErrorDialog(message: string): void {
    this.loading = false;
    this.cdr.detectChanges();
    this.errorMessage = message;
    this.dialog.open(this.errorDialog);
  }

  closeErrorDialog(): void {
    this.dialog.closeAll();
  }

  filterRestaurants(): void {
    if (this.filterData.searchTerm.trim() !== '') {
      this.restaurantList = this.restaurantList.filter((restaurant: { name: string }) =>
        restaurant.name.toLowerCase().includes(this.filterData.searchTerm.toLowerCase())
      );
      this.showSearchCategory = true;
    } else {
      this.restaurantList = this.originalRestaurantList;
      this.showSearchCategory = false;
    }
  }

  onSearchServiceEntered(searchValue: string): void {
    this.filterData.searchTerm = searchValue.toLowerCase();
    this.filterRestaurants();
  }

  images: string[] = [
    '../../../../../assets/restaurant.jpeg'
  ];
}
