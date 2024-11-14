import { Component, OnInit, ChangeDetectorRef, TemplateRef, ViewChild } from '@angular/core';
import { SanitaryService } from '../../services/sanitary.service';
import { Router } from '@angular/router';
import { MatDialog } from '@angular/material/dialog';

import { UserType,ApiResponse } from '../../sanitary-interface';

@Component({
  selector: 'app-sanitary-home',
  templateUrl: './sanitary-home.component.html',
  styleUrls: ['./sanitary-home.component.css'] 
})
export class SanitaryHomeComponent implements OnInit {
  filterData = { searchTerm: '', category: '' };
  sanitaryList: UserType[] = [];
  originalSanitaryList: UserType[] = [];
  showSearchCategory: boolean = false;
  loading: boolean = true; 

  /** Reference to the error dialog template. */
  @ViewChild('errorDialog') errorDialog!: TemplateRef<string>;
  errorMessage: string = '';

  constructor(
    private sanitaryService: SanitaryService, 
    private router: Router,
    private cdr: ChangeDetectorRef,
    public dialog: MatDialog
  ) {}

    /** Initializes the component and fetches sanitary specialization data.*/
  ngOnInit(): void {
    this.getSanitarySpecialization();// Fetch sanitary specialization data on initialization
  }
  
  /** Retrieves sanitary specialization data from local storage or the server.*/
  getSanitarySpecialization(): void {
    this.loading = true; // Start the spinner before checking local storage
    const cachedSanitary = localStorage.getItem('sanitaryData');
    if (cachedSanitary) {
      this.sanitaryList = JSON.parse(cachedSanitary);
      this.originalSanitaryList = this.sanitaryList;
      this.loading = false; // Stop the spinner since data is already available
      this.cdr.detectChanges(); // Update the view
    } else {
      this.fetchSanitarySpecializationFromServer(); // Fetch from server if data is not in local storage
    }
  }
  
    /** Fetches sanitary specialization data from the server and updates local storage */
  fetchSanitarySpecializationFromServer(): void {
    this.loading = true; // Ensure the spinner is running while fetching
    this.cdr.detectChanges();
    this.sanitaryService.getSanitarySpecialization().subscribe(
      (data: ApiResponse) => {
        if (data.body && data.body.length > 0) {
          this.sanitaryList = data.body;
          this.originalSanitaryList = data.body;
          console.log('Sanitary data fetched:', this.sanitaryList); 
          localStorage.setItem('sanitaryData', JSON.stringify(this.sanitaryList));
        } else {
          this.showErrorDialog('No data found');
        }
        this.loading = false; // Stop the spinner after the fetch is complete
        this.cdr.detectChanges();
      },
      (error: string) => {
        console.error('Error fetching sanitary specialization:', error);
        this.showErrorDialog('Error fetching data');
        this.loading = false; // Stop the spinner on error
        this.cdr.detectChanges();
      }
    );
  }
  
  
  /** Filters the sanitary list based on the search term */
  filterSanitary(): void {
    if (this.filterData.searchTerm.trim() !== '') {
      this.sanitaryList = this.originalSanitaryList.filter((sanitary: UserType) =>
        sanitary.name.toLowerCase().includes(this.filterData.searchTerm.toLowerCase())
      );
      this.showSearchCategory = true;
    } else {
      this.sanitaryList = this.originalSanitaryList;
      this.showSearchCategory = false;
    }
    this.cdr.detectChanges();
  }

  /**
   * Handles the input from the search bar component.
   * @param searchValue - The value entered in the search bar.
   */
  onSearchServiceEntered(searchvalue: string): void {
    this.filterData.searchTerm = searchvalue.toLowerCase();
    this.filterSanitary();
  }
  
  /**
   * Navigates to the sanitary list page based on specialization ID.
   * @param specialization_id - The ID of the sanitary specialization.
   */
  loadSanitary(specialization_id: number): void {
    this.router.navigate(['/sanitary-list', specialization_id]); 
  }

   /**
   * Opens the error dialog with the specified message.
   * @param message - The message to display in the error dialog.
   */
  showErrorDialog(message: string): void {
    this.loading = false; // Hide spinner
    this.cdr.detectChanges();
    this.errorMessage = message;
    this.dialog.open(this.errorDialog);
  }

   /** Closes the currently open error dialog. */
  closeErrorDialog(): void {
    this.dialog.closeAll();
  }

   /** Array of image URLs for displaying in the component. */
  images: string[] = [
    'https://thumbs.dreamstime.com/z/cleaning-service-horizontal-composition-cleaning-service-professional-duties-offer-flat-horizontal-composition-floor-washing-145166493.jpg',
  ];
}
