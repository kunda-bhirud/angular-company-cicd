import { Component, OnInit, ChangeDetectorRef, TemplateRef, ViewChild } from '@angular/core';
import { Router } from '@angular/router';
import { MatDialog } from '@angular/material/dialog';
import { CharteredAccountantService } from '../../services/chartered-accountant.service';

import { UserType,ApiResponse } from '../../ca-interface';

@Component({
  selector: 'app-chartered-accountant-home',
  templateUrl: './chartered-accountant-home.component.html',
  styleUrls: ['./chartered-accountant-home.component.css']
})
export class CharteredAccountantHomeComponent implements OnInit {
  filterData = { searchTerm: '', category: '' };
  charteredAccountantList: UserType[] = [];
  originalCharteredAccountantList: UserType[] = [];
  showSearchCategory: boolean = false;
  loading: boolean = true; 

  @ViewChild('errorDialog') errorDialog!: TemplateRef<string>;

  images: string[] = [
    'https://tse3.mm.bing.net/th?id=OIP.OrZ6pBFLpoJNR-jQ-s6gogHaEK&pid=Api&P=0&h=180', 
  ];
  errorMessage: string = '';

  /**
   * Constructor for CharteredAccountantHomeComponent
   * @param charteredAccountantService Service for fetching chartered accountant data
   * @param router Angular Router for navigation
   * @param cdr ChangeDetectorRef for managing UI updates
   * @param dialog Angular Material dialog for displaying modals
   */
  constructor(
    private charteredAccountantService: CharteredAccountantService, 
    private router: Router,
    private cdr: ChangeDetectorRef,
    public dialog: MatDialog
  ) {}

  /**
   * Angular lifecycle hook that runs after component initialization.
   * Fetches the chartered accountant data from cache or server.
   */
  ngOnInit(): void {
    this.getCharteredAccountant();
  }

  /** Retrieves the chartered accountant data from local storage if available, otherwise calls the server. */
  getCharteredAccountant() {
    const cachedCharteredAccountant = localStorage.getItem('charteredAccountantsData');
    if (cachedCharteredAccountant) {
      this.charteredAccountantList = JSON.parse(cachedCharteredAccountant);
      this.originalCharteredAccountantList = this.charteredAccountantList;
      this.loading = false; 
      this.cdr.detectChanges();
    } else {
      this.fetchCharteredAccountantFromServer();
    }
  }

  /**
   * Fetches the chartered accountant data from the server.
   * Sets loading state, handles errors, and updates the view accordingly.
   */
  fetchCharteredAccountantFromServer(){
    this.loading = true; 
    this.cdr.detectChanges();
    this.charteredAccountantService.getCharteredAccountant().subscribe(
      (data: ApiResponse) => {
        if (data.body && data.body.length > 0) {
          this.charteredAccountantList = data.body;
          this.originalCharteredAccountantList = data.body;
          localStorage.setItem('charteredAccountantsData', JSON.stringify(this.charteredAccountantList));
        } else {
          this.showErrorDialog('No data found');
        }
        this.loading = false; 
        this.cdr.detectChanges();
      },
      (error: string) => {
        this.showErrorDialog('Error fetching data');
      }
    );
  }

  /**
   * Filters the chartered accountant list based on the search term entered.
   * If search term is empty, resets to the original chartered accountant list.
   */
  filterCharteredAccountant(){
    if (this.filterData.searchTerm.trim() !== '') {
      this.charteredAccountantList = this.originalCharteredAccountantList.filter((charteredAccountant: { name: string }) =>
        charteredAccountant.name.toLowerCase().includes(this.filterData.searchTerm.toLowerCase())
      );
      this.showSearchCategory = true;
    } else {
      this.charteredAccountantList = this.originalCharteredAccountantList;
      this.showSearchCategory = false;
    }
    this.cdr.detectChanges();
  }

  /**
   * Updates the search term and triggers the chartered accountant list filter.
   * @param searchvalue Value entered for the search
   */
  onSearchServiceEntered(searchvalue: string){
    this.filterData.searchTerm = searchvalue.toLowerCase();
    this.filterCharteredAccountant();
  }

  /**
   * Navigates to a detailed list of chartered accountants based on specialization ID.
   * @param specialization_id ID of the specialization to filter by
   */
  loadCharteredAccountant(specialization_id: number){
    this.router.navigate(['/chartered-accountant-list', specialization_id]);        
  }

  /**
   * Shows an error dialog with a specified message.
   * @param message Message to display in the error dialog
   */          
  showErrorDialog(message: string){
    this.loading = false; // Hide spinner
    this.cdr.detectChanges();    
    this.errorMessage = message;
    this.dialog.open(this.errorDialog);
  }

  /** Closes any open error dialogs. */
  closeErrorDialog(){
    this.dialog.closeAll();
  }

}
