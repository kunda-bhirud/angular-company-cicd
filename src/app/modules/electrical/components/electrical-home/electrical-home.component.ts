import { CommonModule } from '@angular/common';
import { ReactiveFormsModule } from '@angular/forms';
import { Component, OnInit, ChangeDetectorRef, TemplateRef, ViewChild } from '@angular/core';
import { Router } from '@angular/router';
import { MatDialog } from '@angular/material/dialog';
import { SharedModule } from "../../../Shared/Components/shared/shared.module";
import { ElectricalService } from '../../services/electrical.service';
import { ElectricalApiResponse, ElectricalUserType } from '../../electrical-interface';

/**
 * Component for displaying the Electrical Home page.
 * Provides functionalities to display and filter a list of electricians.
 */
@Component({
  selector: 'app-electrical-home',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, SharedModule],
  templateUrl: './electrical-home.component.html',
  styleUrls: ['./electrical-home.component.css']
})
export class ElectricalHomeComponent implements OnInit {

  /** Object to store filter data for search term and category */
  readonly filterData = { searchTerm: '', category: '' };

  /** List of electricians to display (immutable) */
  electriciansList: ReadonlyArray<ElectricalUserType> = [];  

  /** Original list of electricians for reference (immutable) */
  originalElectriciansList: ReadonlyArray<ElectricalUserType> = [];  

  /** Flag to show or hide search category dropdown */
  showSearchCategory = false;

  /** Flag indicating whether data is being loaded */
  loading = true;

  /** Template reference for the error dialog */
  @ViewChild('errorDialog') errorDialog!: TemplateRef<ElectricalApiResponse>;

  /** Error message to be displayed in the dialog */
  errorMessage = "";

  /** Array to store image URLs for display */
  readonly images: string[] = [
    '../../../../../assets/cal-5.jpg'
  ];

  /**
   * Constructor to inject necessary services.
   * @param electricalService - Service to fetch electrician data
   * @param router - Router to navigate between pages
   * @param cdr - ChangeDetectorRef to handle manual change detection
   * @param dialog - MatDialog for handling dialogs
   */
  constructor(
    private readonly electricalService: ElectricalService,
    private readonly router: Router,
    private readonly cdr: ChangeDetectorRef,
    public dialog: MatDialog
  ) { }

  /**
   * Lifecycle hook that is called after component initialization.
   * Fetches the initial list of electricians.
   */
  ngOnInit(): void {
    this.getElectricians();
  }

  /**
   * Retrieves the list of electricians.
   * Checks local storage for cached data before fetching from server.
   */
  getElectricians(): void {
    const cachedElectricians = localStorage.getItem('electriciansData');
    if (cachedElectricians) {
      this.electriciansList = JSON.parse(cachedElectricians) as ReadonlyArray<ElectricalUserType>;
      this.originalElectriciansList = this.electriciansList;
      this.loading = false;
      this.cdr.detectChanges();
    } else {
      this.fetchElectriciansFromServer();
    }
  }

  /**
   * Fetches the list of electricians from the server.
   * Updates the list and caches data if successful, otherwise shows error dialog.
   */
  fetchElectriciansFromServer(): void {
    this.loading = true;
    this.cdr.detectChanges();
    this.electricalService.getElectricians().subscribe(
      data => {
        if (data.body && data.body.length > 0) {
          this.electriciansList = Object.freeze(data.body) as ReadonlyArray<ElectricalUserType>;
          this.originalElectriciansList = this.electriciansList;
          localStorage.setItem('electriciansData', JSON.stringify(this.electriciansList));
        } else {
          this.showErrorDialog('No data found');
        }
        this.loading = false;
        this.cdr.detectChanges();
      },
      () => {
        this.showErrorDialog('Error fetching data');
      }
    );
  }

  /**
   * Filters the list of electricians based on the search term.
   * Updates the list to display only matching entries.
   */
  filterElectricians(): void {
    this.electriciansList = this.filterData.searchTerm.trim() !== ''
      ? this.originalElectriciansList.filter((electrician) =>
          electrician.name.toLowerCase().includes(this.filterData.searchTerm.toLowerCase())
        )
      : this.originalElectriciansList;

    this.showSearchCategory = this.filterData.searchTerm.trim() !== '';
    this.cdr.detectChanges();
  }

  /**
   * Loads electricians by specialization and navigates to the list page.
   * @param Specialization_id - ID of the specialization to filter electricians
   */
  loadElectricians(Specialization_id: number): void {
    this.loading = true;
    this.cdr.detectChanges();
    this.electricalService.getElectricalBySpecialization(Specialization_id).subscribe(
      data => {
        if (data.body && data.body.length > 0) {
          this.loading = false;
          this.cdr.detectChanges();
          this.router.navigate(['/electrical-list', Specialization_id]);
        } else {
          this.showErrorDialog('No data found');
        }
      },
      error => {
        console.error('Error fetching electrician by specialization:', error);
        this.showErrorDialog('Error fetching data');
      }
    );
  }

  /**
   * Handles input changes in the search bar and triggers filtering.
   * @param searchValue - The search term entered by the user
   */
  onSearchServiceEntered(searchValue: string): void {
    this.filterData.searchTerm = searchValue.toLowerCase();
    this.filterElectricians();
  }

  /**
   * Opens an error dialog with the specified message.
   * @param message - The error message to display
   */
  showErrorDialog(message: string): void {
    this.loading = false;
    this.cdr.detectChanges();
    this.errorMessage = message;
    this.dialog.open(this.errorDialog);
  }

  /**
   * Closes all open error dialogs.
   */
  closeErrorDialog(): void {
    this.dialog.closeAll();
  }
}
