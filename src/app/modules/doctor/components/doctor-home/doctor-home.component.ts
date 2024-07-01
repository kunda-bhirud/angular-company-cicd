import { Component, OnInit, ChangeDetectorRef, TemplateRef, ViewChild } from '@angular/core';
import { DoctorsService } from '../../services/doctors.service';
import { Router } from '@angular/router';
import { MatDialog } from '@angular/material/dialog';

@Component({
  selector: 'app-doctor-home',
  templateUrl: './doctor-home.component.html',
  styleUrls: ['./doctor-home.component.css']
})
export class DoctorHomeComponent implements OnInit {
  filterData = { searchTerm: '', category: '' };
  doctorsList: any;
  originalDoctorsList: any;
  showSearchCategory: boolean = false;
  loading: boolean = true; // Use this flag for showing spinner

  @ViewChild('errorDialog') errorDialog!: TemplateRef<any>;
  errorMessage: string = '';

  constructor(
    private doctorsService: DoctorsService,
    private router: Router,
    private cdr: ChangeDetectorRef,
    public dialog: MatDialog
  ) {}

  ngOnInit(): void {
    this.getDoctors();
  }

  getDoctors(): void {
    const cachedDoctors = localStorage.getItem('doctorsData');
    if (cachedDoctors) {
      this.doctorsList = JSON.parse(cachedDoctors);
      this.originalDoctorsList = this.doctorsList;
      this.loading = false; // Hide spinner
      this.cdr.detectChanges();
    } else {
      this.fetchDoctorsFromServer();
    }
  }

  fetchDoctorsFromServer(): void {
    this.loading = true; // Show spinner
    this.cdr.detectChanges();
    this.doctorsService.getDoctors().subscribe(
      data => {
        if (data.body && data.body.length > 0) {
          this.doctorsList = data.body;
          this.originalDoctorsList = data.body;
          console.log('Doctors data fetched:', this.doctorsList); // Log the data here
          localStorage.setItem('doctorsData', JSON.stringify(this.doctorsList));
        } else {
          this.showErrorDialog('No data found');
        }
        this.loading = false; // Hide spinner
        this.cdr.detectChanges();
      },
      error => {
        console.error('Error fetching doctors:', error);
        this.showErrorDialog('Error fetching data');
      }
    );
  }

  filterDoctors(): void {
    if (this.filterData.searchTerm.trim() !== '') {
      this.doctorsList = this.originalDoctorsList.filter((doctor: { name: string }) =>
        doctor.name.toLowerCase().includes(this.filterData.searchTerm.toLowerCase())
      );
      this.showSearchCategory = true;
    } else {
      this.doctorsList = this.originalDoctorsList;
      this.showSearchCategory = false;
    }
    this.cdr.detectChanges();
  }

  onSearchServiceEntered(searchvalue: string): void {
    this.filterData.searchTerm = searchvalue.toLowerCase();
    this.filterDoctors();
  }

  loadDoctors(Specialization_id: number): void {
    this.loading = true; // Show spinner
    this.cdr.detectChanges();
    this.doctorsService.getDoctorsBySpecialization(Specialization_id).subscribe(
      data => {
        if (data.body && data.body.length > 0) {
          this.loading = false; // Hide spinner
          this.cdr.detectChanges();
          this.router.navigate(['/doctorlist', Specialization_id]);
        } else {
          this.showErrorDialog('No data found');
        }
      },
      error => {
        console.error('Error fetching doctors by specialization:', error);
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
    '../../../../../assets/doctor.jpeg',
  ];
}
