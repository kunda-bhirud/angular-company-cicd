import { Component, OnInit, ChangeDetectorRef, TemplateRef, ViewChild } from '@angular/core';
import { Router } from '@angular/router';
import { MatDialog } from '@angular/material/dialog';
import { SchoolService } from '../../service/school.service';

import { UserType,ApiResponse } from '../../school-interface';

@Component({
  selector: 'app-school-home',
  templateUrl: './school-home.component.html',
  styleUrls: ['./school-home.component.css']
})
export class SchoolHomeComponent implements OnInit {
  filterData = { searchTerm: '', category: '' };
  schoolList: UserType[] = [];
  originalSchoolList: UserType[] = [];
  showSearchCategory: boolean = false;
  loading: boolean = true; 

  @ViewChild('errorDialog') errorDialog!: TemplateRef<string>;

  images: string[] = [
    '../../../../../assets/school img.jpg', 
  ];
  errorMessage: string = '';

   /**
   * Constructor for SchoolHomeComponent
   * @param schoolService Service for fetching school data
   * @param router Angular Router for navigation
   * @param cdr ChangeDetectorRef for managing UI updates
   * @param dialog Angular Material dialog for displaying modals
   */
  constructor(
    private schoolService: SchoolService, 
    private router: Router,
    private cdr: ChangeDetectorRef,
    public dialog: MatDialog
  ) {}

    /**
   * Angular lifecycle hook that runs after component initialization.
   * Fetches the school data from cache or server.
   */
  ngOnInit(): void {
    this.getSchool();
  }

   /** Retrieves the school data from local storage if available, otherwise calls the server.*/
  getSchool(): void {
    const cachedSchool = localStorage.getItem('schoolsData');
    if (cachedSchool) {
      this.schoolList = JSON.parse(cachedSchool);
      this.originalSchoolList = this.schoolList;
      this.loading = false; 
      this.cdr.detectChanges();
    } else {
      this.fetchSchoolFromServer();
    }
  }

    /**
   * Fetches the school data from the server.
   * Sets loading state, handles errors, and updates the view accordingly.
   */
  fetchSchoolFromServer(): void {
    this.loading = true; 
    this.cdr.detectChanges();
    this.schoolService. getSchool().subscribe(
      (data: ApiResponse) => {
        if (data.body && data.body.length > 0) {
          this.schoolList = data.body;
          this.originalSchoolList = data.body;
          console.log('School data fetched:', this.schoolList); 
          localStorage.setItem('schoolData', JSON.stringify(this.schoolList));
        } else {
          this.showErrorDialog('No data found');
        }
        this.loading = false; 
        this.cdr.detectChanges();
      },
      (error: string) => {
        console.error('Error fetching school:', error);
        this.showErrorDialog('Error fetching data');
      }
    );
  }

    /**
   * Filters the school list based on the search term entered.
   * If search term is empty, resets to the original school list.
   */
  filterSchool(): void {
    if (this.filterData.searchTerm.trim() !== '') {
      this.schoolList = this.originalSchoolList.filter((school: { name: string }) =>
        school.name.toLowerCase().includes(this.filterData.searchTerm.toLowerCase())
      );
      this.showSearchCategory = true;
    } else {
      this.schoolList = this.originalSchoolList;
      this.showSearchCategory = false;
    }
    this.cdr.detectChanges();
  }

    /**
   * Updates the search term and triggers the school list filter.
   * @param searchvalue Value entered for the search
   */
  onSearchServiceEntered(searchvalue: string): void {
    this.filterData.searchTerm = searchvalue.toLowerCase();
    this.filterSchool();
  }

    /**
   * Navigates to a detailed list of schools based on specialization ID.
   * @param specialization_id ID of the specialization to filter by
   */
  loadSchool(specialization_id: number): void {
      this.router.navigate(['/school-list', specialization_id]); 
     }

   /**
   * Shows an error dialog with a specified message.
   * @param message Message to display in the error dialog
   */   
  showErrorDialog(message: string): void {
    this.loading = false; // Hide spinner
    this.cdr.detectChanges();
    this.errorMessage = message;
    this.dialog.open(this.errorDialog);
  }

   /** Closes any open error dialogs.*/
  closeErrorDialog(): void {
    this.dialog.closeAll();
  }
 
}