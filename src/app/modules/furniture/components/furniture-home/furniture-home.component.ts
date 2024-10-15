import { Component, OnInit, ChangeDetectorRef, TemplateRef, ViewChild } from '@angular/core';
import { FurnitureService } from '../../services/furniture.service';
import { Router } from '@angular/router';
import { MatDialog } from '@angular/material/dialog';
import { CommonModule } from '@angular/common';
import { SearchComponent } from 'src/app/Components/searchBarComponet/search.component'; // Ensure the path is correct

@Component({
  selector: 'app-furniture-home',
  templateUrl: './furniture-home.component.html',
  styleUrls: ['./furniture-home.component.css'] // Fixed property name from styleUrl to styleUrls
})
export class FurnitureHomeComponent implements OnInit {
  filterData = { searchTerm: '', category: '' };
  furnitureList: any;
  originalFurnitureList: any;
  showSearchCategory: boolean = false;
  loading: boolean = true; 
  @ViewChild('errorDialog') errorDialog!: TemplateRef<any>;
  errorMessage: string = '';

  constructor(
    private furnitureService: FurnitureService, 
    private router: Router,
    private cdr: ChangeDetectorRef,
    public dialog: MatDialog
  ) {}

  ngOnInit(): void {
    this.getFurnitureSpecialization();
  }
  
  getFurnitureSpecialization(): void {
    this.loading = true; // Start the spinner before checking local storage
    const cachedFurniture = localStorage.getItem('furnitureData');
    if (cachedFurniture) {
      this.furnitureList = JSON.parse(cachedFurniture);
      this.originalFurnitureList = this.furnitureList;
      this.loading = false; // Stop the spinner since data is already available
      this.cdr.detectChanges(); // Update the view
    } else {
      this.fetchFurnitureSpecializationFromServer(); // Fetch from server if data is not in local storage
    }
  }
  
  fetchFurnitureSpecializationFromServer(): void {
    this.loading = true; // Ensure the spinner is running while fetching
    this.cdr.detectChanges();
    this.furnitureService.getFurnitureSpecialization().subscribe(
      (data: any) => {
        if (data.body && data.body.length > 0) {
          this.furnitureList = data.body;
          this.originalFurnitureList = data.body;
          console.log('Furniture data fetched:', this.furnitureList); 
          localStorage.setItem('furnitureData', JSON.stringify(this.furnitureList));
        } else {
          this.showErrorDialog('No data found');
        }
        this.loading = false; // Stop the spinner after the fetch is complete
        this.cdr.detectChanges();
      },
      (error: any) => {
        console.error('Error fetching furniture specialization:', error);
        this.showErrorDialog('Error fetching data');
        this.loading = false; // Stop the spinner on error
        this.cdr.detectChanges();
      }
    );
  }
  
  filterFurniture(): void {
    if (this.filterData.searchTerm.trim() !== '') {
      this.furnitureList = this.originalFurnitureList.filter((furniture: { name: string }) =>
        furniture.name.toLowerCase().includes(this.filterData.searchTerm.toLowerCase())
      );
      this.showSearchCategory = true;
    } else {
      this.furnitureList = this.originalFurnitureList;
      this.showSearchCategory = false;
    }
    this.cdr.detectChanges();
  }

  onSearchServiceEntered(searchvalue: string): void {
    this.filterData.searchTerm = searchvalue.toLowerCase();
    this.filterFurniture();
  }
  
  loadFurniture(specialization_id: number): void {
    this.router.navigate(['/furniture-list', specialization_id]); 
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
    'https://www.pixelstalk.net/wp-content/uploads/images1/Free-furniture-wallpapers.jpg',
  ];
}
