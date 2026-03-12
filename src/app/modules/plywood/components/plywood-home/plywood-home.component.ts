import { CommonModule } from '@angular/common';
import { ReactiveFormsModule } from '@angular/forms';
import { Component, OnInit, ChangeDetectorRef, TemplateRef, ViewChild } from '@angular/core';
import { Router } from '@angular/router';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { ActivatedRoute } from '@angular/router';
import { IPlywood } from '../../plywood-interface';
import { SharedModule } from "../../../Shared/Components/shared/shared.module";
import { plywoodService } from '../../services/plywood.service';

@Component({
  selector: 'app-plywood-home',
  standalone: true,
  imports: [CommonModule,MatDialogModule,
    ReactiveFormsModule, SharedModule],
  templateUrl: './plywood-home.component.html',
  styleUrls: ['./plywood-home.component.css'] // Fix here
})
export class PlywoodHomeComponent implements OnInit {
  filterData = { searchTerm: '', category: '' };
  plywoodList: IPlywood[] = [];
  originalPlywoodServicesList: IPlywood[] = [];
  showSearchCategory = false;
  loading = true;
  @ViewChild('errorDialog') errorDialog!: TemplateRef<string>;
  errorMessage = '';

  constructor(
  private plywoodService: plywoodService,
  private router: Router,
  private route: ActivatedRoute,
  private cdr: ChangeDetectorRef,
  public dialog: MatDialog
) {}
  ngOnInit() {
    this.getPlywoodServices();
  }
  getPlywoodServices() {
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
  fetchPlywoodServicesFromServer() {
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
  filterPlywoodServices()
  {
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

loadPlywood(specializationId: number) {
  this.loading = true; // show loader
  this.cdr.detectChanges();

  this.plywoodService.getPlywoodBySpecialization(specializationId).subscribe(
    (data: any) => {

      let responseBody = data.body;

      // Handle AWS Lambda string response
      if (typeof responseBody === 'string') {
        responseBody = JSON.parse(responseBody);
      }

      if (responseBody && responseBody.length > 0) {

        this.loading = false;
        this.cdr.detectChanges();

        // navigate to list page
        this.router.navigate(['/plywood/plywood-list', specializationId]);

      } else {
        this.showErrorDialog('No plywood services found');
      }
    },
    (error) => {
      console.error('API Error:', error);
      this.showErrorDialog('Error fetching plywood data');
    }
  );
}
onImageError(event: any) {
  event.target.src = 'assets/sheets.png';
}
  onSearchServiceEntered(searchValue: string) {
    this.filterData.searchTerm = searchValue.toLowerCase();
    this.filterPlywoodServices();
  }

 showErrorDialog(errorMessage: string) {
  this.errorMessage = errorMessage;
  this.dialog.open(this.errorDialog);
}
  closeErrorDialog() {
    this.dialog.closeAll();
  }
  images: string[] = [
    'https://forestplywood.com/app/uploads/2020/10/ForestPlywood-Blog-HardwoodPlywood@2x-607x318.jpg'
  ];
}
