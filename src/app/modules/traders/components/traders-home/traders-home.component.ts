import { CommonModule } from '@angular/common';
import { ReactiveFormsModule } from '@angular/forms';
import { Component, OnInit, ChangeDetectorRef, TemplateRef, ViewChild } from '@angular/core';
import { Router } from '@angular/router';
import { MatDialog } from '@angular/material/dialog';
import { SharedModule } from "../../../Shared/Components/shared/shared.module";
import { TradersService } from '../../services/traders.service';

@Component({
  selector: 'app-traders-home',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, SharedModule],
  templateUrl: './traders-home.component.html',
  styleUrls: ['./traders-home.component.css']
})
export class TradersHomeComponent implements OnInit {
  filterData = { searchTerm: '', category: '' };
  tradersList: any;
  originalTradersList: any;
  showSearchCategory: boolean = false;
  loading: boolean = true;
  @ViewChild('errorDialog') errorDialog!: TemplateRef<any>;
  errorMessage: string = '';

  constructor(
    private tradersService: TradersService,
    private router: Router,
    private cdr: ChangeDetectorRef,
    public dialog: MatDialog
  ) {}

  ngOnInit(): void {
    this.getTraders();
  }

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
