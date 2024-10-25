import { CommonModule } from '@angular/common';
import { ReactiveFormsModule } from '@angular/forms';
import { Component, OnInit, ChangeDetectorRef, TemplateRef, ViewChild } from '@angular/core';
import { Router } from '@angular/router';
import { MatDialog } from '@angular/material/dialog';
import { SharedModule } from "../../../Shared/Components/shared/shared.module";
import { GoldshopService } from '../../services/goldshop.service';

@Component({
  selector: 'app-goldshop-home',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, SharedModule],
  templateUrl: './goldshop-home.component.html',
  styleUrls: ['./goldshop-home.component.css'] // Fix here
})
export class GoldshopHomeComponent implements OnInit {
  filterData = { searchTerm: '', category: '' };
  goldshopsList: any;
  originalGoldshopsList: any;
  showSearchCategory: boolean = false;
  loading: boolean = true;
  @ViewChild('errorDialog') errorDialog!: TemplateRef<any>;
  errorMessage: string = '';

  constructor(
    private goldshopservice: GoldshopService,
    private router: Router,
    private cdr: ChangeDetectorRef,
    public dialog: MatDialog
  ) { }

  ngOnInit(): void {
    this.getGoldshops();
  }

  getGoldshops(): void {
    const cachedGoldshops = localStorage.getItem('goldshopsData');
    if (cachedGoldshops) {
      this.goldshopsList = JSON.parse(cachedGoldshops);
      this.originalGoldshopsList = this.goldshopsList;
      this.loading = false;
      this.cdr.detectChanges();
    } else {
      this.fetchGoldshopsFromServer();
    }
  }

  fetchGoldshopsFromServer(): void {
    this.loading = true;
    this.cdr.detectChanges();
    this.goldshopservice.getGoldshops().subscribe(
      data => {
        if (data.body && data.body.length > 0) {
          this.goldshopsList = data.body;
          this.originalGoldshopsList = data.body;
          localStorage.setItem('goldshopsData', JSON.stringify(this.goldshopsList));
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

  filterGoldshops(): void {
    if (this.filterData.searchTerm.trim() !== '') {
      this.goldshopsList = this.originalGoldshopsList.filter((goldshop: { name: string }) =>
        goldshop.name.toLowerCase().includes(this.filterData.searchTerm.toLowerCase())
      );
      this.showSearchCategory = true;
    } else {
      this.goldshopsList = this.originalGoldshopsList;
      this.showSearchCategory = false;
    }
    this.cdr.detectChanges();
  }

  loadGoldshops(specialization_id: number): void {
    this.loading = true; // Show spinner
    this.cdr.detectChanges();
    this.goldshopservice.getGoldshopsBySpecialization(specialization_id).subscribe(
      data => {
        if (data.body && data.body.length > 0) {
          this.loading = false; // Hide spinner
          this.cdr.detectChanges();
          this.router.navigate(['/goldshop-list', specialization_id]);
        } else {
          this.showErrorDialog('No data found');
        }
      },
      error => {
        console.error('Error fetching goldshop by specialization:', error);
        this.showErrorDialog('Error fetching data');
      }
    );
  }
  // loadGoldshops(specialization_id: number): void {
  //   this.router.navigate(['/goldshop-list', specialization_id]); 
  //  }
  onSearchServiceEntered(searchValue: string): void {
    this.filterData.searchTerm = searchValue.toLowerCase();
    this.filterGoldshops();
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
    'https://img.freepik.com/free-vector/jewelry-shop-with-people-buy-gold-chain-ring_107791-12202.jpg?ga=GA1.1.1694419571.1727150374&semt=ais_hybrid'
  ];
}

  
