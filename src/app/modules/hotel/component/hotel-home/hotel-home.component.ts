import { Component, OnInit, ChangeDetectorRef, TemplateRef, ViewChild } from '@angular/core';
import { HotelService} from '../../services/hotel.service';
import { Router } from '@angular/router';
import { MatDialog } from '@angular/material/dialog';
import { UserType,ApiResponse } from '../../hotel-interface';

@Component({
  selector: 'app-hotel-home', 
  templateUrl: './hotel-home.component.html',
  styleUrls: ['./hotel-home.component.css'] 
})

export class HotelHomeComponent implements OnInit {
  filterData = { searchTerm: '', category: '' };
  hotelList: UserType[] = [];
  originalHotelList: UserType[] = [];
  showSearchCategory: boolean = false;
  loading: boolean = true; 
  @ViewChild('errorDialog') errorDialog!: TemplateRef<string>;
  errorMessage: string = '';

  constructor(
    private hotelService: HotelService, 
    private router: Router,
    private cdr: ChangeDetectorRef,
    public dialog: MatDialog
  ) {}

  ngOnInit(): void {
    this.getHotel(); // Fetch hotel data when component initializes
  }
  
  // Method to get hotels from local storage or server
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
  
   // Method to fetch hotel data from the server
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
  
  
  
 // Method to filter hotels based on search criteria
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

   // Method to handle search input from the search component
  onSearchServiceEntered(searchvalue: string): void {
    this.filterData.searchTerm = searchvalue.toLowerCase();
    this.filterHotel();
  }
  
// Method to navigate to hotel list based on specialization ID
  loadHotel(specialization_id: number): void {
    this.router.navigate(['/hotel-list', specialization_id]); 
  }

    // Method to show error dialog with a specific message
  showErrorDialog(message: string): void {
    this.loading = false; // Hide spinner
    this.cdr.detectChanges();
    this.errorMessage = message;
    this.dialog.open(this.errorDialog);
  }

   // Method to close the error dialog
  closeErrorDialog(): void {
    this.dialog.closeAll();
  }

  images: string[] = [
    '../../../../../assets/hotel.jpg',
  ];
}
