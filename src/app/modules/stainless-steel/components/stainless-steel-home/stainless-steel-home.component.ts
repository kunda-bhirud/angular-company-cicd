import { CommonModule } from '@angular/common';
import { ReactiveFormsModule } from '@angular/forms';
import { Component, OnInit, ChangeDetectorRef, TemplateRef, ViewChild } from '@angular/core';
import { Router } from '@angular/router';
import { MatDialog } from '@angular/material/dialog';
import { SharedModule } from "../../../Shared/Components/shared/shared.module";
import { StainlessSteelService } from '../../services/stainless-steel.service'; // Service for fetching stainless steel data

@Component({
  selector: 'app-stainless-steel-home', // Component selector
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    SharedModule
  ],
  templateUrl: './stainless-steel-home.component.html', // Path to component's template
  styleUrls: ['./stainless-steel-home.component.css'] // Path to component's CSS
})
export class StainlessSteelHomeComponent implements OnInit {
  filterData = { searchTerm: '', category: '' }; // Filter data for search functionality
  stainlessSteelList: any; // Array to hold all stainless steel items
  originalStainlessSteelServicesList: any; // Original array for resetting filter
  showSearchCategory: boolean = false; // Flag to toggle search results
  loading: boolean = true; // Loading state for data fetching
  @ViewChild('errorDialog') errorDialog!: TemplateRef<any>; // Reference to the error dialog template
  errorMessage: string = ''; // Error message to display

  constructor(
    private stainlessSteelService: StainlessSteelService, // Service for stainless steel data
    private router: Router, // Router for navigation
    private cdr: ChangeDetectorRef, // Change detector for UI updates
    public dialog: MatDialog // Dialog for displaying error messages
  ) {}

  ngOnInit(): void {
    // Initialization method to fetch stainless steel services
    this.getStainlessSteelServices();
  }

  getStainlessSteelServices(): void {
    // Fetch stainless steel services data from cache or server
    const cachedStainlessSteelServices = localStorage.getItem('stainlessSteelServicesData');
    if (cachedStainlessSteelServices) {
      // If cached data is available, use it
      this.stainlessSteelList = JSON.parse(cachedStainlessSteelServices);
      this.originalStainlessSteelServicesList = this.stainlessSteelList;
      this.loading = false;
      this.cdr.detectChanges();
    } else {
      // If no cached data, fetch from the server
      this.fetchStainlessSteelServicesFromServer();
    }
  }

  fetchStainlessSteelServicesFromServer(): void {
    // Fetch stainless steel services from the server
    this.loading = true;
    this.cdr.detectChanges();
    this.stainlessSteelService.getStainlessSteels().subscribe(
      data => {
        if (data.body && data.body.length > 0) {
          // Update the list if data is received successfully
          this.stainlessSteelList = data.body;
          this.originalStainlessSteelServicesList = data.body;
          localStorage.setItem('stainlessSteelServicesData', JSON.stringify(this.stainlessSteelList));
        } else {
          // Show error if no data is found
          this.showErrorDialog('No data found');
        }
        this.loading = false;
        this.cdr.detectChanges();
      },
      error => {
        // Handle errors during data fetch
        this.showErrorDialog('Error fetching data');
      }
    );
  }

  filterStainlessSteelServices(): void {
    // Filter stainless steel services based on search term
    if (this.filterData.searchTerm.trim() !== '') {
      this.stainlessSteelList = this.originalStainlessSteelServicesList.filter((service: { name: string }) =>
        service.name.toLowerCase().includes(this.filterData.searchTerm.toLowerCase())
      );
      this.showSearchCategory = true;
    } else {
      // Reset the list if search term is empty
      this.stainlessSteelList = this.originalStainlessSteelServicesList;
      this.showSearchCategory = false;
    }
    this.cdr.detectChanges();
  }
  
  loadStainlessSteel(specializationId: number): void {
    // Load stainless steel services based on specialization
    this.loading = true; // Show spinner
    this.cdr.detectChanges();
    this.stainlessSteelService.getStainlessSteelBySpecialization(specializationId).subscribe(
      data => {
        if (data.body && data.body.length > 0) {
          this.loading = false; // Hide spinner
          this.cdr.detectChanges();
          this.router.navigate(['/stainless-steel-list', specializationId]); // Navigate to the list view
        } else {
          this.showErrorDialog('No data found');
        }
      },
      error => {
        console.error('Error fetching stainless steel services by specialization:', error);
        this.showErrorDialog('Error fetching data');
      }
    );
  }

  onSearchServiceEntered(searchValue: string): void {
    // Trigger search filtering when a search term is entered
    this.filterData.searchTerm = searchValue.toLowerCase();
    this.filterStainlessSteelServices();
  }

  showErrorDialog(message: string): void {
    // Show error dialog with the specified message
    this.loading = false;
    this.cdr.detectChanges();
    this.errorMessage = message;
    this.dialog.open(this.errorDialog);
  }

  closeErrorDialog(): void {
    // Close the error dialog
    this.dialog.closeAll();
  }

  images: string[] = [
    'https://www.shutterstock.com/shutterstock/photos/2477485045/display_1500/stock-photo-flat-steel-pipe-product-group-square-pipe-construction-steel-products-such-as-black-steel-pipes-2477485045.jpg' // Placeholder image URL for stainless steel
  ];
}
