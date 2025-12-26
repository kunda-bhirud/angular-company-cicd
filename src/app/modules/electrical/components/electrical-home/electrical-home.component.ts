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
  electriciansList: readonly ElectricalUserType[] = [];  

  /** Original list of electricians for reference (immutable) */
  originalElectriciansList: readonly ElectricalUserType[] = [];  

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
  getElectricians() {
  const cachedElectricians = localStorage.getItem('electriciansData');

  if (cachedElectricians) {
    this.electriciansList = Object.freeze(
      JSON.parse(cachedElectricians)
    ) as readonly ElectricalUserType[];

    this.originalElectriciansList = this.electriciansList;
    this.loading = false;
    // ❌ detectChanges not needed here
  } else {
    this.fetchElectriciansFromServer();
  }
}


  /**
   * Fetches the list of electricians from the server.
   * Updates the list and caches data if successful, otherwise shows error dialog.
   */
fetchElectriciansFromServer() {
  this.loading = true;

  this.electricalService.getElectricians().subscribe({
    next: (res: ElectricalApiResponse) => {
      // ✅ res.body exists now
      if (res?.body?.length) {
        this.electriciansList = Object.freeze(
          res.body
        ) as readonly ElectricalUserType[];

        this.originalElectriciansList = this.electriciansList;

        localStorage.setItem(
          'electriciansData',
          JSON.stringify(this.electriciansList)
        );
      } else {
        this.showErrorDialog('No data found');
      }

      this.loading = false;
      this.cdr.detectChanges();
    },
    error: () => {
      this.loading = false;
      this.showErrorDialog('Error fetching data');
      this.cdr.detectChanges();
    }
  });
}


  /**
   * Filters the list of electricians based on the search term.
   * Updates the list to display only matching entries.
   */
  filterElectricians() {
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
  loadElectricians(Specialization_id: number) {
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
        this.showErrorDialog('Error fetching data');
      }
    );
  }

  /**
   * Handles input changes in the search bar and triggers filtering.
   * @param searchValue - The search term entered by the user
   */
  onSearchServiceEntered(searchValue: string) {
    this.filterData.searchTerm = searchValue.toLowerCase();
    this.filterElectricians();
  }

  /**
   * Opens an error dialog with the specified message.
   * @param message - The error message to display
   */
  showErrorDialog(message: string) {
    this.loading = false;
    this.cdr.detectChanges();
    this.errorMessage = message;
    this.dialog.open(this.errorDialog);
  }

  /**
   * Closes all open error dialogs.
   */
  closeErrorDialog() {
    this.dialog.closeAll();
  }
}
