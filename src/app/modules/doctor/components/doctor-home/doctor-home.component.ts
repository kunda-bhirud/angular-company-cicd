import { Component, OnInit, ChangeDetectorRef, TemplateRef, ViewChild } from '@angular/core';
import { DoctorsService } from '../../services/doctors.service';
import { Router } from '@angular/router';
import { MatDialog } from '@angular/material/dialog';

import { UserType,ApiResponse } from '../../doctor-interface';

@Component({
  selector: 'app-doctor-home',
  templateUrl: './doctor-home.component.html',
  styleUrls: ['./doctor-home.component.css']
})
export class DoctorHomeComponent implements OnInit {
  filterData = { searchTerm: '', category: '' };
  doctorsList:  UserType[] = [];
  originalDoctorsList:  UserType[] = [];
  showSearchCategory: boolean = false;
  loading: boolean = true; // Use this flag for showing spinner

  @ViewChild('errorDialog') errorDialog!: TemplateRef<string>;
  errorMessage: string = '';

   /**
   * Constructor for the DoctorHomeComponent.
   * 
   * @param {DoctorsService} doctorsService Service to interact with the backend API to fetch doctor data.
   * @param {Router} router Angular router to navigate to different routes.
   * @param {ChangeDetectorRef} cdr Change detection service to manually trigger change detection.
   * @param {MatDialog} dialog Service to open dialogs for error messages.
   */
  constructor(
    private doctorsService: DoctorsService,
    private router: Router,
    private cdr: ChangeDetectorRef,
    public dialog: MatDialog
  ) {}

    /** Initializes the component and fetches the doctors data. */
  ngOnInit(): void {
    this.getDoctors();
  }

    /**
   * Retrieves the doctors list either from localStorage (if cached) or from the server.
   */
  getDoctors(): void {
    const cachedDoctors = localStorage.getItem('doctorsData');
    if (cachedDoctors) {
      this.doctorsList = JSON.parse(cachedDoctors)as UserType[];
      this.originalDoctorsList = this.doctorsList;
      this.loading = false; // Hide spinner
      this.cdr.detectChanges();
    } else {
      this.fetchDoctorsFromServer();
    }
  }

   /**
   * Fetches doctors data from the server and updates the component state.
   */
  fetchDoctorsFromServer(): void {
    this.loading = true; // Show spinner
    this.cdr.detectChanges();
    this.doctorsService.getDoctors().subscribe(
      (data: ApiResponse<UserType[]>) => {
        if (data.body && data.body.length > 0) {
          this.doctorsList = data.body;
          this.originalDoctorsList = data.body;
          console.log('Doctors data fetched:', this.doctorsList); // Log the data here
          localStorage.setItem('doctorsData', JSON.stringify(this.doctorsList));
        } else {
          this.showErrorDialog('No data found');
        }
        this.loading = false; // Hide spinner
        this.cdr.detectChanges();
      },
      error => {
        console.error('Error fetching doctors:', error);
        this.showErrorDialog('Error fetching data');
      }
    );
  }

   /**
   * Filters the doctors list based on the search term.
   * 
   * If the search term is provided, it filters the doctors by name.
   */
  filterDoctors(): void {
    if (this.filterData.searchTerm.trim() !== '') {
      this.doctorsList = this.originalDoctorsList.filter((doctor: UserType) =>
        doctor.name.toLowerCase().includes(this.filterData.searchTerm.toLowerCase())
      );
      this.showSearchCategory = true;
    } else {
      this.doctorsList = this.originalDoctorsList;
      this.showSearchCategory = false;
    }
    this.cdr.detectChanges();
  }

    /**
   * Handles the search input value and triggers filtering.
   * 
   * @param {string} searchvalue The value entered in the search box.
   */
  onSearchServiceEntered(searchvalue: string): void {
    this.filterData.searchTerm = searchvalue.toLowerCase();
    this.filterDoctors();
  }

   /**
   * Loads doctors based on the selected specialization and navigates to the doctor list page.
   * 
   * @param {number} Specialization_id The ID of the specialization to filter doctors by.
   */
  loadDoctors(Specialization_id: number) {
    this.loading = true;
    this.cdr.detectChanges();
    this.doctorsService.getDoctorsBySpecialization(Specialization_id).subscribe(
      (data: ApiResponse<UserType[]>) => {
        if (data.body && data.body.length > 0) {
          this.loading = false;
          this.cdr.detectChanges();
          this.router.navigate(['/doctorlist', Specialization_id]); // Ensure the route is defined correctly
        } else {
          this.showErrorDialog('No data found');
        }
      },
      error => {
        console.error('Error fetching beauty spas by specialization:', error);
        this.showErrorDialog('Error fetching data');
      }
    );
  }

 /**
   * Displays an error dialog with the provided message.
   * 
   * @param {string} message The error message to display.
   */
  showErrorDialog(message: string): void {
    this.loading = false; // Hide spinner
    this.cdr.detectChanges();
    this.errorMessage = message;
    this.dialog.open(this.errorDialog);
  }

  /** Closes the error dialog. */
  closeErrorDialog(): void {
    this.dialog.closeAll();
  }

  /** Array of image paths to be displayed */
  images: string[] = [
    '../../../../../assets/doctor.jpeg',
  ];
}
