import { CommonModule } from '@angular/common';
import { SharedModule } from "../../../Shared/Components/shared/shared.module";
import { Component, OnInit, ChangeDetectorRef, TemplateRef, ViewChild } from '@angular/core';
import { Router } from '@angular/router';
import { MatDialog } from '@angular/material/dialog';
import { BeautySpaService } from '../../services/beauty-spa.service';
import { ReactiveFormsModule } from '@angular/forms';


@Component({
  selector: 'app-beauty-spa-home',
  standalone: true,
  imports: [CommonModule, SharedModule],
  templateUrl: './beauty-spa-home.component.html',
  styleUrls: ['./beauty-spa-home.component.css']
})
export class BeautySpaHomeComponent {
  filterData = { searchTerm: '', category: '' };
 beautySpaList: any;
  originalBeautySpaList: any;
  showSearchCategory: boolean = false;
  loading: boolean = true; // Use this flag for showing spinner
  @ViewChild('errorDialog') errorDialog!: TemplateRef<any>;
  errorMessage: string = '';

  constructor(
    private beautySpaService: BeautySpaService,
    private router: Router, 
    private cdr: ChangeDetectorRef,
    public dialog: MatDialog
  ) { }
  
  ngOnInit(): void {
    this.getBeautySpa();
  }
  
  getBeautySpa(): void {
    const cachedBeautySpa = localStorage.getItem('beautySpaData');
    if (cachedBeautySpa) {
      this.beautySpaList = JSON.parse(cachedBeautySpa);
      this.originalBeautySpaList = this.beautySpaList;
      this.loading = false; // Hide spinner since data is already cached
      this.cdr.detectChanges();
    } else {
      this.fetchBeautySpaFromServer();
    }
  }
  
  fetchBeautySpaFromServer(): void {
    this.loading = true; // Show spinner while fetching from server
    this.cdr.detectChanges();
    this.beautySpaService.getBeautySpaData(1).subscribe(
      data => {
        if (data.body && data.body.length > 0) {
          this.beautySpaList = data.body;
          this.originalBeautySpaList = data.body;
          console.log('BeautySpa data fetched:', this.beautySpaList);
          localStorage.setItem('beautySpaData', JSON.stringify(this.beautySpaList));
        } else {
          this.showErrorDialog('No data found');
        }
        this.loading = false; // Hide spinner after data is fetched
        this.cdr.detectChanges();
      },
      error => {
        
        this.showErrorDialog('Error fetching data');
      }
    );
  }
  filterbeautySpa(): void {
    if (this.filterData.searchTerm.trim() !== '') {
      this.beautySpaList = this.originalBeautySpaList.filter((parlour: { name: string }) =>
        parlour.name.toLowerCase().includes(this.filterData.searchTerm.toLowerCase())
      );
      this.showSearchCategory = true;
    } else {
      this.beautySpaList = this.originalBeautySpaList;
      this.showSearchCategory = false;
    }
    this.cdr.detectChanges();
  }

  loadBeautySpa(specializationId: any): void {
    this.loading = true; // Show spinner
    this.cdr.detectChanges();
    this.beautySpaService.getBeautyspaSpecialization(specializationId).subscribe(
      data => {
        if (data.body && data.body.length > 0) {
          this.loading = false; // Hide spinner
          this.cdr.detectChanges();
          this.router.navigate(['/beauty-spa-list', specializationId]); // Ensure the route is defined correctly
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
  onSearchServiceEntered(searchText: string) {
    // Handle the search text here
    console.log(searchText); // You can process or log the search text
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
    '../../../../../assets/spa.jpeg',
  ];
}
