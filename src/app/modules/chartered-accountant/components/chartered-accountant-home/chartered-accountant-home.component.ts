import { Component, OnInit, ChangeDetectorRef, TemplateRef, ViewChild } from '@angular/core';
import { Router } from '@angular/router';
import { MatDialog } from '@angular/material/dialog';
import { CharteredAccountantService } from '../../services/chartered-accountant.service';

@Component({
  selector: 'app-chartered-accountant-home', // Updated selector
  templateUrl: './chartered-accountant-home.component.html', // Updated template URL
  styleUrls: ['./chartered-accountant-home.component.css'] // Updated style URL
})
export class CharteredAccountantHomeComponent implements OnInit { // Updated component name
  filterData = { searchTerm: '', category: '' };
  charteredAccountantList: any; // Updated variable name
  originalCharteredAccountantList: any; // Updated variable name
  showSearchCategory: boolean = false;
  loading: boolean = true; 
  @ViewChild('errorDialog') errorDialog!: TemplateRef<any>;
  errorMessage: string = '';
  
  constructor(
    private charteredAccountantService: CharteredAccountantService, // Updated service
    private router: Router,
    private cdr: ChangeDetectorRef,
    public dialog: MatDialog
  ) {}

  ngOnInit(): void {
    this.getCharteredAccountant(); // Updated method call
  }

  getCharteredAccountant(): void { // Updated method name
    const cachedCharteredAccountant = localStorage.getItem('charteredAccountantData'); // Updated cache key
    if (cachedCharteredAccountant) {
      this.charteredAccountantList = JSON.parse(cachedCharteredAccountant);
      this.originalCharteredAccountantList = this.charteredAccountantList;
      this.loading = false; 
      this.cdr.detectChanges();
    } else {
      this.fetchCharteredAccountantFromServer(); // Updated method call
    }
  }

  fetchCharteredAccountantFromServer(): void { // Updated method name
    this.loading = true; 
    this.cdr.detectChanges();
    this.charteredAccountantService.getCharteredAccountant().subscribe( // Updated service call
      (data: any) => {
        if (data.body && data.body.length > 0) {
          this.charteredAccountantList = data.body;
          this.originalCharteredAccountantList = data.body;
          console.log('Chartered Accountant data fetched:', this.charteredAccountantList); // Updated log message
          localStorage.setItem('charteredAccountantData', JSON.stringify(this.charteredAccountantList)); // Updated cache key
        } else {
          this.showErrorDialog('No data found');
        }
        this.loading = false; 
        this.cdr.detectChanges();
      },
      (error: any) => {
        console.error('Error fetching chartered accountant:', error); // Updated error message
        this.showErrorDialog('Error fetching data');
      }
    );
  }

  filterCharteredAccountant(): void { // Updated method name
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

  onSearchServiceEntered(searchValue: string): void {
    this.filterData.searchTerm = searchValue.toLowerCase();
    this.filterCharteredAccountant(); // Updated method call
  }

  loadCharteredAccountant(specialization_id: number): void { // Updated method name
    this.router.navigate(['/chartered-accountant-list', specialization_id]); // Updated route
  }

  showErrorDialog(message: string): void {
    this.loading = false; // Hide spinner
    this.cdr.detectChanges();
    this.errorMessage = message;
    this.dialog.open(this.errorDialog);
  }

  closeErrorDialog(): void {
    this.dialog.closeAll();
  }

  images: string[] = [
    'https://www.taxscan.in/wp-content/uploads/2023/08/Chartered-Accountant-Advocate-Declare-Content-True-best-information-belief-ITAT-TAXSCAN.jpeg', // Updated image path
  ];
}
