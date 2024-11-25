/** Import third-party modules */
import { Component, OnInit, ChangeDetectorRef, TemplateRef, ViewChild } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { SharedModule } from "../../../Shared/Components/shared/shared.module";
import { ReactiveFormsModule } from '@angular/forms';

/** Import application modules */
import { PaintService } from '../../services/paint.service';
import { PaintUserType } from '../../paint-interface';

/**
 * Component responsible for displaying the home page for the Paint application.
 * Handles fetching, filtering, and displaying a list of paint items, as well as error handling.
 */
@Component({
  selector: 'app-paint-home',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, SharedModule],
  templateUrl: './paint-home.component.html',
  styleUrls: ['./paint-home.component.css']
})

export class PaintHomeComponent implements OnInit {
  filterData = { searchTerm: '', category: '' };
  paintList: PaintUserType[] = [];
  originalPaintList: PaintUserType[] = [];
  showSearchCategory: boolean = false;
  loading: boolean = true;
  @ViewChild('errorDialog') errorDialog!: TemplateRef<string>;
  errorMessage: string = '';
  images: string[] = [
    '../../../../../assets/AATT-What-do-painters-and-decorators-do.jpg'
  ];

  /**
   * Initializes the PaintHomeComponent with required services.
   * @param {PaintService} paintService - The service for fetching paint data.
   * @param {Router} router - The Angular Router for navigation.
   * @param {ChangeDetectorRef} cdr - Change detector for managing view updates.
   * @param {MatDialog} dialog - Material dialog service for displaying dialogs.
   */
  constructor(
    private paintService: PaintService,
    private router: Router,
    private cdr: ChangeDetectorRef,
    public dialog: MatDialog
  ) { }

  paintHome(): void{
    this.getPaint();
  }

  /**
   * Lifecycle hook that triggers on component initialization.
   * Calls getPaint() to retrieve paint data.
   */
  ngOnInit() {
    this.getPaint();
  }

  /**
   * Retrieves the paint data, either from local storage or from the server.
   */
  getPaint() {
    const cachedPaint = localStorage.getItem('paintData');
    if (cachedPaint) {
      this.paintList = JSON.parse(cachedPaint);
      this.originalPaintList = this.paintList;
      this.loading = false;
      this.cdr.detectChanges();
    } else {
      this.fetchPaintFromServer();
    }
  }

  /**
   * Fetches paint data from the server. If successful, caches the data in local storage.
   * Displays an error dialog if the fetch fails.
   */
  fetchPaintFromServer() {
    this.loading = true;
    this.cdr.detectChanges();
    this.paintService.getPaint().subscribe(
      data => {
        if (data.body && data.body.length > 0) {
          this.paintList = data.body;
          this.originalPaintList = data.body;
          localStorage.setItem('paintData', JSON.stringify(this.paintList));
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
   * Filters the paint list based on the search term in filterData.
   */
  filterPaint() {
    if (this.filterData.searchTerm.trim() !== '') {
      this.paintList = this.originalPaintList.filter((paint: { name: string }) =>
        paint.name.toLowerCase().includes(this.filterData.searchTerm.toLowerCase())
      );
      this.showSearchCategory = true;
    } else {
      this.paintList = this.originalPaintList;
      this.showSearchCategory = false;
    }
    this.cdr.detectChanges();
  }

  /**
   * Loads paint items by specialization ID, navigating to the corresponding page if successful.
   * @param {number} Specialization_id - The specialization ID for fetching paint items.
   */
  loadPaint(Specialization_id: number) {
    this.loading = true;
    this.cdr.detectChanges();
    this.paintService.getPaintBySpecialization(Specialization_id).subscribe(
      data => {
        if (data.body && data.body.length > 0) {
          this.loading = false;
          this.cdr.detectChanges();
          this.router.navigate(['/paint-list', Specialization_id]);
        } else {
          this.showErrorDialog('No data found');
        }
      },
      error => {
        console.error('Error fetching paint by specialization:', error);
        this.showErrorDialog('Error fetching data');
      }
    );
  }

  /**
   * Handles search text input from the search service.
   * @param {string} searchText - The search text entered by the user.
   */
  onSearchServiceEntered(searchText: string) {
    console.log(searchText);
  }

  /**
   * Opens an error dialog displaying a specified message.
   * @param {string} message - The error message to display.
   */
  showErrorDialog(message: string) {
    this.loading = false;
    this.cdr.detectChanges();
    this.errorMessage = message;
    this.dialog.open(this.errorDialog);
  }

  closeErrorDialog() {
    this.dialog.closeAll();
  }
}

