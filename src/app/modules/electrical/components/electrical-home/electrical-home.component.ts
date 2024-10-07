import { CommonModule } from '@angular/common';
// import { Component, OnInit } from '@angular/core';
import { ReactiveFormsModule } from '@angular/forms';
import { Component, OnInit, ChangeDetectorRef, TemplateRef, ViewChild } from '@angular/core';
import { Router } from '@angular/router';
import { MatDialog } from '@angular/material/dialog';
import { SharedModule } from "../../../Shared/Components/shared/shared.module";
import { ElectricalService } from '../../services/electrical.service';

@Component({
  selector: 'app-electrical-home',
  standalone: true,
  imports: [CommonModule,
    ReactiveFormsModule, SharedModule],
  templateUrl: './electrical-home.component.html',
  styleUrls: ['./electrical-home.component.css'] // Fix here
})
export class ElectricalHomeComponent implements OnInit {
  filterData = { searchTerm: '', category: '' };
  electriciansList: any;
  originalElectriciansList: any;
  showSearchCategory: boolean = false;
  loading: boolean = true;
  @ViewChild('errorDialog') errorDialog!: TemplateRef<any>;
  errorMessage: string = '';
  constructor(
    private electricalService: ElectricalService,
    private router: Router,
    private cdr: ChangeDetectorRef,
    public dialog: MatDialog
  ) { }
  ngOnInit(): void {
    this.getElectricians();
  }
  getElectricians(): void {
    const cachedElectricians = localStorage.getItem('electriciansData');
    if (cachedElectricians) {
      this.electriciansList = JSON.parse(cachedElectricians);
      this.originalElectriciansList = this.electriciansList;
      this.loading = false;
      this.cdr.detectChanges();
    } else {
      this.fetchElectriciansFromServer();
    }
  }
  fetchElectriciansFromServer(): void {
    this.loading = true;
    this.cdr.detectChanges();
    this.electricalService.getElectricians().subscribe(
      data => {
        if (data.body && data.body.length > 0) {
          this.electriciansList = data.body;
          this.originalElectriciansList = data.body;
          localStorage.setItem('electriciansData', JSON.stringify(this.electriciansList));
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
  filterElectricians(): void {
    if (this.filterData.searchTerm.trim() !== '') {
      this.electriciansList = this.originalElectriciansList.filter((electrician: { name: string }) =>
        electrician.name.toLowerCase().includes(this.filterData.searchTerm.toLowerCase())
      );
      this.showSearchCategory = true;
    } else {
      this.electriciansList = this.originalElectriciansList;
      this.showSearchCategory = false;
    }
    this.cdr.detectChanges();
  }
  loadElectricians(Specialization_id: number): void {
    this.loading = true; // Show spinner
    this.cdr.detectChanges();
    this.electricalService.getElectricalBySpecialization(Specialization_id).subscribe(
      data => {
        if (data.body && data.body.length > 0) {
          this.loading = false; // Hide spinner
          this.cdr.detectChanges();
          this.router.navigate(['/electrical-list', Specialization_id]);
        } else {
          this.showErrorDialog('No data found');
        }
      },
      error => {
        console.error('Error fetching electrician by specialization:', error);
        this.showErrorDialog('Error fetching data');
        
      }
    );
  }
  
  // loadElectricians(specialization_id: number): void {
  //   this.router.navigate(['/electrical-list', specialization_id]); 
  // }
  
  onSearchServiceEntered(searchValue: string): void {
    this.filterData.searchTerm = searchValue.toLowerCase();
    this.filterElectricians();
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
    '../../../../../assets/cal-5.jpg'
  ];
}