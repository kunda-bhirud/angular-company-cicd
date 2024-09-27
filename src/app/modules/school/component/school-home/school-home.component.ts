import { Component, OnInit, ChangeDetectorRef, TemplateRef, ViewChild } from '@angular/core';
import { Router } from '@angular/router';
import { MatDialog } from '@angular/material/dialog';
import { SchoolService } from '../../service/school.service';

@Component({
  selector: 'app-school-home',
  templateUrl: './school-home.component.html',
  styleUrls: ['./school-home.component.css']
})
export class SchoolHomeComponent implements OnInit {
  filterData = { searchTerm: '', category: '' };
  schoolList: any;
  originalSchoolList: any;
  showSearchCategory: boolean = false;
  loading: boolean = true; 

  @ViewChild('errorDialog') errorDialog!: TemplateRef<any>;
  errorMessage: string = '';

  constructor(
    private schoolService: SchoolService, 
    private router: Router,
    private cdr: ChangeDetectorRef,
    public dialog: MatDialog
  ) {}

  ngOnInit(): void {
    this.getSchool();
  }

  getSchool(): void {
    const cachedSchool = localStorage.getItem('schoolsData');
    if (cachedSchool) {
      this.schoolList = JSON.parse(cachedSchool);
      this.originalSchoolList = this.schoolList;
      this.loading = false; 
      this.cdr.detectChanges();
    } else {
      this.fetchSchoolFromServer();
    }
  }

  fetchSchoolFromServer(): void {
    this.loading = true; 
    this.cdr.detectChanges();
    this.schoolService. getSchool().subscribe(
      (data: any) => {
        if (data.body && data.body.length > 0) {
          this.schoolList = data.body;
          this.originalSchoolList = data.body;
          console.log('School data fetched:', this.schoolList); 
          localStorage.setItem('schoolData', JSON.stringify(this.schoolList));
        } else {
          this.showErrorDialog('No data found');
        }
        this.loading = false; 
        this.cdr.detectChanges();
      },
      (error: any) => {
        console.error('Error fetching school:', error);
        this.showErrorDialog('Error fetching data');
      }
    );
  }

  filterSchool(): void {
    if (this.filterData.searchTerm.trim() !== '') {
      this.schoolList = this.originalSchoolList.filter((school: { name: string }) =>
        school.name.toLowerCase().includes(this.filterData.searchTerm.toLowerCase())
      );
      this.showSearchCategory = true;
    } else {
      this.schoolList = this.originalSchoolList;
      this.showSearchCategory = false;
    }
    this.cdr.detectChanges();
  }

  onSearchServiceEntered(searchvalue: string): void {
    this.filterData.searchTerm = searchvalue.toLowerCase();
    this.filterSchool();
  }

  loadSchool(Specialization_id: number): void {
    this.loading = true; // Show spinner
    this.cdr.detectChanges();
    this.schoolService.getSchoolBySpecialization(Specialization_id).subscribe(
      data => {
        if (data.body && data.body.length > 0) {
          this.loading = false; // Hide spinner
          this.cdr.detectChanges();
          this.router.navigate(['/schoollist', Specialization_id]);
        } else {
          this.showErrorDialog('No data found');
        }
      },
      error => {
        console.error('Error fetching schools by specialization:', error);
        this.showErrorDialog('Error fetching data');
      }
    );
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
    '../../../../../assets/school img.jpg', 
  ];
}
