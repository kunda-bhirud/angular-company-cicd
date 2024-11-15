import { CommonModule } from '@angular/common';
import { ReactiveFormsModule } from '@angular/forms';
import { Component, OnInit, ChangeDetectorRef, TemplateRef, ViewChild } from '@angular/core';
import { Router } from '@angular/router';
import { MatDialog } from '@angular/material/dialog';

import { IPlywood } from '../../plywood-interface';
import { SharedModule } from "../../../Shared/Components/shared/shared.module";
import { plywoodService } from '../../services/plywood.service';

@Component({
  selector: 'app-plywood-home',
  standalone: true,
  imports: [CommonModule,
    ReactiveFormsModule, SharedModule],
  templateUrl: './plywood-home.component.html',
  styleUrls: ['./plywood-home.component.css'] // Fix here
})
export class PlywoodHomeComponent implements OnInit {
  filterData = { searchTerm: '', category: '' };
  plywoodList: IPlywood[] = [];
  originalPlywoodServicesList: IPlywood[] = [];
  showSearchCategory: boolean = false;
  loading: boolean = true;
  @ViewChild('errorDialog') errorDialog!: TemplateRef<string>;
  errorMessage: string = '';
  constructor(
    private plywoodService: plywoodService,
    private router: Router,
    private cdr: ChangeDetectorRef,
    public dialog: MatDialog
  ) { }
  ngOnInit(): void {
    this.getPlywoodServices();
  }
  getPlywoodServices(): void {
    const cachedPlywoodServices = localStorage.getItem('plywoodServicesData');
    if (cachedPlywoodServices) {
      this.plywoodList = JSON.parse(cachedPlywoodServices);
      this.originalPlywoodServicesList = this.plywoodList;
      this.loading = false;
      this.cdr.detectChanges();
    } else {
      this.fetchPlywoodServicesFromServer();
    }
  }
  fetchPlywoodServicesFromServer(): void {
    this.loading = true;
    this.cdr.detectChanges();
    this.plywoodService.getPlywoods().subscribe(
      data => {
        if (data.body && data.body.length > 0) {
          this.plywoodList = data.body;
          this.originalPlywoodServicesList = data.body;
          localStorage.setItem('plywoodServicesData', JSON.stringify(this.plywoodList));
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
  filterPlywoodServices(): void {
    if (this.filterData.searchTerm.trim() !== '') {
      this.plywoodList = this.originalPlywoodServicesList.filter((service: { name: string }) =>
        service.name.toLowerCase().includes(this.filterData.searchTerm.toLowerCase())
      );
      this.showSearchCategory = true;
    } else {
      this.plywoodList = this.originalPlywoodServicesList;
      this.showSearchCategory = false;
    }
    this.cdr.detectChanges();
  }
  loadPlywood(Specialization_id: number): void {
    this.loading = true;
    this.cdr.detectChanges();
    this.plywoodService.getPlywoodBySpecialization(Specialization_id).subscribe(
      data => {
        if (data.body && data.body.length > 0) {
          this.loading = false; 
          this.cdr.detectChanges();
          this.router.navigate(['/plywood-list', Specialization_id]);
        } else {
          this.showErrorDialog('No data found');
        }
      },
      error => {
        console.error('Error fetching plywood services by specialization:', error);
        this.showErrorDialog('Error fetching data');
      }
    );
  }

  onSearchServiceEntered(searchValue: string): void {
    this.filterData.searchTerm = searchValue.toLowerCase();
    this.filterPlywoodServices();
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
    'https://forestplywood.com/app/uploads/2020/10/ForestPlywood-Blog-HardwoodPlywood@2x-607x318.jpg'
  ];
}
