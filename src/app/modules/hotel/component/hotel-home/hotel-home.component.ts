import { Component, OnInit, ChangeDetectorRef, TemplateRef, ViewChild } from '@angular/core';
import { HotelService } from '../../services/hotel.service';
import { Router } from '@angular/router';
import { MatDialog } from '@angular/material/dialog';
import { UserType, ApiResponse } from '../../hotel-interface';

@Component({
  selector: 'app-hotel-home', 
  templateUrl: './hotel-home.component.html',
  styleUrls: ['./hotel-home.component.css'] 
})

/**
 * @class HotelHomeComponent
 * @implements OnInit
 * @description Component for displaying a list of hotels with filtering and search functionality.
 */
export class HotelHomeComponent implements OnInit {
  /** Stores filter criteria for hotel search */
  filterData = { searchTerm: '', category: '' };
  
  /** List of hotels retrieved from server or local storage */
  hotelList: UserType[] = [];
  
  /** Original list of hotels for reference when filtering */
  originalHotelList: UserType[] = [];
  
  /** Toggles the display of search category filter */
  showSearchCategory: boolean = false;
  
  /** Spinner control for loading state */
  loading: boolean = true; 
  
  /** Error dialog template reference */
  @ViewChild('errorDialog') errorDialog!: TemplateRef<string>;
  
  /** Stores error message to display in dialog */
  errorMessage: string = '';

  /**
   * @constructor
   * @param hotelService Service to fetch hotel data
   * @param router Router for navigation
   * @param cdr ChangeDetectorRef for view updates
   * @param dialog MatDialog for error dialog handling
   */
  constructor(
    private hotelService: HotelService, 
    private router: Router,
    private cdr: ChangeDetectorRef,
    public dialog: MatDialog
  ) {}

  /**
   * @method ngOnInit
   * @description Lifecycle hook to initialize component and fetch hotel data.
   */
  ngOnInit(): void {
    this.getHotel(); // Fetch hotel data when component initializes
  }
  
  /**
   * @method getHotel
   * @description Retrieves hotels from local storage if available, or fetches from the server.
   */
  getHotel(): void {
    this.loading = true; // Start the spinner before checking local storage
    const cachedHotel = localStorage.getItem('hotelsData');
    if (cachedHotel) {
      this.hotelList = JSON.parse(cachedHotel);
      this.originalHotelList = this.hotelList;
      this.loading = false; // Stop the spinner since data is already available
      this.cdr.detectChanges(); // Update the view
    } else {
      this.fetchHotelFromServer(); // Fetch from server if data is not in local storage
    }
  }
  
  /**
   * @method fetchHotelFromServer
   * @description Fetches hotel data from the server and stores it in local storage.
   */
  fetchHotelFromServer(): void {
    this.loading = true;
    this.cdr.detectChanges();
    this.hotelService.getHotel().subscribe(
      (data: ApiResponse) => {
        if (data.body && data.body.length > 0) {
          this.hotelList = data.body;
          this.originalHotelList = data.body;
          console.log('Hotel data fetched:', this.hotelList);
          localStorage.setItem('hotelsData', JSON.stringify(this.hotelList));
        } else {
          this.showErrorDialog('No data found');
        }
        this.loading = false;
        this.cdr.detectChanges();
      },
      (error: Error) => {
        console.error('Error fetching hotel:', error);
        this.showErrorDialog('Error fetching data');
        this.loading = false;
        this.cdr.detectChanges();
      }
    );
  }
  
  /**
   * @method filterHotel
   * @description Filters the hotel list based on the search term entered by the user.
   */
  filterHotel(): void {
    if (this.filterData.searchTerm.trim() !== '') {
      this.hotelList = this.originalHotelList.filter((hotel: { name: string }) =>
        hotel.name.toLowerCase().includes(this.filterData.searchTerm.toLowerCase())
      );
      this.showSearchCategory = true;
    } else {
      this.hotelList = this.originalHotelList;
      this.showSearchCategory = false;
    }
    this.cdr.detectChanges();
  }

  /**
   * @method onSearchServiceEntered
   * @param searchvalue Value entered in the search input field
   * @description Handles search input to filter hotel list.
   */
  onSearchServiceEntered(searchvalue: string): void {
    this.filterData.searchTerm = searchvalue.toLowerCase();
    this.filterHotel();
  }
  
  /**
   * @method loadHotel
   * @param specialization_id Specialization ID for the hotel category
   * @description Navigates to the hotel list based on the selected specialization.
   */
  loadHotel(specialization_id: number): void {
    this.router.navigate(['/hotel-list', specialization_id]); 
  }

  /**
   * @method showErrorDialog
   * @param message Error message to display in the dialog
   * @description Displays an error dialog with a specified message.
   */
  showErrorDialog(message: string): void {
    this.loading = false; // Hide spinner
    this.cdr.detectChanges();
    this.errorMessage = message;
    this.dialog.open(this.errorDialog);
  }

  /**
   * @method closeErrorDialog
   * @description Closes the currently open error dialog.
   */
  closeErrorDialog(): void {
    this.dialog.closeAll();
  }

  /** Array of image URLs for display */
  images: string[] = [
    '../../../../../assets/hotel.jpg',
  ];
}
