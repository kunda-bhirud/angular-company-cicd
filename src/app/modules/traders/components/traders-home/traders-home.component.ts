/** Import third-party modules */ 
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule } from '@angular/forms';
import { Component, OnInit, ChangeDetectorRef, TemplateRef, ViewChild } from '@angular/core';
import { Router } from '@angular/router';
import { MatDialog } from '@angular/material/dialog';

/** Import application modules */
import { SharedModule } from "../../../Shared/Components/shared/shared.module";
import { TradersService } from '../../services/traders.service';
import { ITraders, ITradApiResponse } from '../../traders.interface';

/**
 * Component responsible for displaying the home page for the Traders application.
 * Handles fetching, filtering, and displaying a list of traders items, as well as error handling.
 */
@Component({
  selector: 'app-traders-home',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, SharedModule],
  templateUrl: './traders-home.component.html',
  styleUrls: ['./traders-home.component.css']
})

export class TradersHomeComponent implements OnInit {
  filterData = { searchTerm: '', category: '' };
  tradersList: ITraders[] = [];
  originalTradersList: ITraders[] = [];
  showSearchCategory: boolean = false;
  loading: boolean = true;
  @ViewChild('errorDialog') errorDialog!: TemplateRef<string>;
  errorMessage: string = '';

  /**
   * Initializes the TradersHomeComponent with required services.
   * @param tradersService - The service for fetching paint data.
   * @param router - The Angular Router for navigation.
   * @param cdr - Change detector for managing view updates.
   * @param dialog - Material dialog service for displaying dialogs.
   */
  constructor(
    private tradersService: TradersService,
    private router: Router,
    private cdr: ChangeDetectorRef,
    public dialog: MatDialog
  ) {}

  ngOnInit(): void {
    this.getTraders();
  }

  /**
   * Retrieves the paint data, either from local storage or from the server.
   */
  getTraders(): void {
    const cachedTraders = localStorage.getItem('tradersData');
    if (cachedTraders) {
      this.tradersList = JSON.parse(cachedTraders);
      this.originalTradersList = this.tradersList;
      this.loading = false;
      this.cdr.detectChanges();
    } else {
      this.fetchTradersFromServer();
    }
  }

   /**
   * Fetches paint data from the server. If successful, caches the data in local storage.
   * Displays an error dialog if the fetch fails.
   */
  fetchTradersFromServer(): void {
    this.loading = true;
    this.cdr.detectChanges();
    this.tradersService.getTraders().subscribe(
      data => {
        if (data.body && data.body.length > 0) {
          this.tradersList = data.body;
          this.originalTradersList = data.body;
          localStorage.setItem('tradersData', JSON.stringify(this.tradersList));
        } else {
          this.showErrorDialog('No data found');
        }
        this.loading = false;
        this.cdr.detectChanges();
      },
      error => {
        this.showErrorDialog('Error fetching data');
      }
    );
  }

  filterTraders(): void {
    if (this.filterData.searchTerm.trim() !== '') {
      this.tradersList = this.originalTradersList.filter((trader: { name: string }) =>
        trader.name.toLowerCase().includes(this.filterData.searchTerm.toLowerCase())
      );
      this.showSearchCategory = true;
    } else {
      this.tradersList = this.originalTradersList;
      this.showSearchCategory = false;
    }
    this.cdr.detectChanges();
  }

  loadTraders(specialization_id: number): void {
    this.loading = true;
    this.cdr.detectChanges();
    this.tradersService.getTradersBySpecialization(specialization_id).subscribe(
      data => {
        if (data.body && data.body.length > 0) {
          this.loading = false;
          this.cdr.detectChanges();
          this.router.navigate(['/traders-list', specialization_id]);
        } else {
          this.showErrorDialog('No data found');
        }
      },
      error => {
        console.error('Error fetching trader by specialization:', error);
        this.showErrorDialog('Error fetching data');
      }
    );
  }

  onSearchServiceEntered(searchValue: string): void {
    this.filterData.searchTerm = searchValue.toLowerCase();
    this.filterTraders();
  }

   /**
   * Opens an error dialog displaying a specified message.
   * @param {string} message - The error message to display.
   */
  showErrorDialog(message: string): void {
    this.loading = false;
    this.cdr.detectChanges();
    this.errorMessage = message;
    this.dialog.open(this.errorDialog);
  }

  closeErrorDialog(): void {
    this.dialog.closeAll();
  }

  images: string[] = [
    'https://img.freepik.com/free-photo/beautiful-cryptocurrency-hologram-design_23-2149250220.jpg?size=626&ext=jpg&ga=GA1.1.1694419571.1727150374&semt=ais_hybrid-rr-similar'
  ];
}
