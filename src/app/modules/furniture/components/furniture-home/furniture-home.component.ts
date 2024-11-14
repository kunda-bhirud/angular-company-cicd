import { Component, OnInit, ChangeDetectorRef, TemplateRef, ViewChild } from '@angular/core';
import { FurnitureService } from '../../services/furniture.service';
import { Router } from '@angular/router';
import { MatDialog } from '@angular/material/dialog';

import { UserType,ApiResponse } from '../../furniture-interface';

@Component({
  selector: 'app-furniture-home',
  templateUrl: './furniture-home.component.html',
  styleUrls: ['./furniture-home.component.css'] // Fixed property name from styleUrl to styleUrls
})
export class FurnitureHomeComponent implements OnInit {
  filterData = { searchTerm: '', category: '' };
  furnitureList: UserType[] = [];
  originalFurnitureList:UserType[] = [];
  showSearchCategory: boolean = false;
  loading: boolean = true; 

  @ViewChild('errorDialog') errorDialog!: TemplateRef<string>;
  errorMessage: string = '';

    /**
   * @param furnitureService Service to interact with furniture API.
   * @param router Router to navigate between views.
   * @param cdr ChangeDetectorRef to manually trigger change detection.
   * @param dialog MatDialog for opening modal dialogs.
   */
  constructor(
    private furnitureService: FurnitureService, 
    private router: Router,
    private cdr: ChangeDetectorRef,
    public dialog: MatDialog
  ) {}

   /** Lifecycle hook to initialize the component and fetch furniture specialization data.  */
  ngOnInit(): void {
    this.getFurnitureSpecialization();
  }
  
   /** Fetch furniture specialization data either from local storage or from the server. */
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
  
    /** Fetch the furniture specialization data from the server and update the UI accordingly. */
  fetchFurnitureSpecializationFromServer(): void {
    this.loading = true; // Ensure the spinner is running while fetching
    this.cdr.detectChanges();
    this.furnitureService.getFurnitureSpecialization().subscribe(
      (data: ApiResponse) => {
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
      (error: string) => {
        console.error('Error fetching furniture specialization:', error);
        this.showErrorDialog('Error fetching data');
        this.loading = false; // Stop the spinner on error
        this.cdr.detectChanges();
      }
    );
  }
  
  
  /** Filter the furniture list based on the search term provided by the user. */
  filterFurniture(): void {
    if (this.filterData.searchTerm.trim() !== '') {
      this.furnitureList = this.originalFurnitureList.filter((furniture: UserType) =>
        furniture.name.toLowerCase().includes(this.filterData.searchTerm.toLowerCase())
      );
      this.showSearchCategory = true;
    } else {
      this.furnitureList = this.originalFurnitureList;
      this.showSearchCategory = false;
    }
    this.cdr.detectChanges();
  }

   /**
   * Called when the user enters a search term in the search input.
   * @param searchvalue The search term entered by the user.
   */
  onSearchServiceEntered(searchvalue: string): void {
    this.filterData.searchTerm = searchvalue.toLowerCase();
    this.filterFurniture();
  }
  
    /**
   * Navigate to the furniture list page with the specified specialization ID.
   * @param specialization_id The ID of the furniture specialization to navigate to.
   */
  loadFurniture(specialization_id: number): void {
    this.router.navigate(['/furniture-list', specialization_id]); 
  }

  /**
   * Display an error dialog with the specified message.
   * @param message The error message to display.
   */
  showErrorDialog(message: string): void {
    this.loading = false; // Hide spinner
    this.cdr.detectChanges();
    this.errorMessage = message;
    this.dialog.open(this.errorDialog);
  }

  /** Close the error dialog. */
  closeErrorDialog(): void {
    this.dialog.closeAll();
  }

  images: string[] = [
    'https://www.pixelstalk.net/wp-content/uploads/images1/Free-furniture-wallpapers.jpg',
  ];
}
