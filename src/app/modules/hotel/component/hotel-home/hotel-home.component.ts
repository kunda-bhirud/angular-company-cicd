import { Component, OnInit, ChangeDetectorRef, TemplateRef, ViewChild } from '@angular/core';
import { HotelService } from '../../services/hotel.service';
import { Router } from '@angular/router';
import { MatDialog } from '@angular/material/dialog';
import { CommonModule } from '@angular/common';
import { SearchComponent } from 'src/app/Components/searchBarComponet/search.component'; // Ensure the path is correct

@Component({
  selector: 'app-hotel-home',
  // standalone: true, 
  // imports: [CommonModule,searchComponent], 
  templateUrl: './hotel-home.component.html',
  styleUrls: ['./hotel-home.component.css'] // Fixed property name from styleUrl to styleUrls
})
export class HotelHomeComponent implements OnInit {
  filterData = { searchTerm: '', category: '' };
  hotelList: any;
  originalHotelList: any;
  showSearchCategory: boolean = false;
  loading: boolean = true; 
  @ViewChild('errorDialog') errorDialog!: TemplateRef<any>;
  errorMessage: string = '';

  constructor(
    private hotelService: HotelService, 
    private router: Router,
    private cdr: ChangeDetectorRef,
    public dialog: MatDialog
  ) {}

  ngOnInit(): void {
    this.getHotel();
  }

  getHotel(): void {
    const cachedHotel = localStorage.getItem('hotelsData');
    if (cachedHotel) {
      this.hotelList = JSON.parse(cachedHotel);
      this.originalHotelList = this.hotelList;
      this.cdr.detectChanges();
    } else {
      this.fetchHotelFromServer();
       this.loading = false; 
    }
  }

  fetchHotelFromServer(): void {
    this.loading = true; 
    this.cdr.detectChanges();
    this.hotelService.getHotel().subscribe(
      (data: any) => {
        if (data.body && data.body.length > 0) {
          this.hotelList = data.body;
          this.originalHotelList = data.body;
          console.log('Hotel data fetched:', this.hotelList); 
          localStorage.setItem('hotelData', JSON.stringify(this.hotelList));
        } else {
          this.showErrorDialog('No data found');
        }
        this.loading = false; 
        this.cdr.detectChanges();
      },
      (error: any) => {
        console.error('Error fetching hotel:', error);
        this.showErrorDialog('Error fetching data');
      }
    );
  }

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

  onSearchServiceEntered(searchvalue: string): void {
    this.filterData.searchTerm = searchvalue.toLowerCase();
    this.filterHotel();
  }
  

  loadHotel(specialization_id: number): void {
    this.router.navigate(['/hotel-list', specialization_id]); 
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
    '../../../../../assets/hotel.jpg',
  ];
}
