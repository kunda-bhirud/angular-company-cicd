import { Component, OnInit, ChangeDetectorRef, TemplateRef, ViewChild } from '@angular/core';
import { Router } from '@angular/router';
import { MatDialog } from '@angular/material/dialog';
import { StudioService } from '../../services/studio.service';

@Component({
  selector: 'app-studio-home',
  templateUrl: './studio-home.component.html',
  styleUrls: ['./studio-home.component.css']
})
export class StudioHomeComponent implements OnInit {
  filterData = { searchTerm: '', category: '' };
  studioList: any;
  originalStudioList: any;
  showSearchCategory: boolean = false;
  loading: boolean = true;
  @ViewChild('errorDialog') errorDialog!: TemplateRef<any>;
  errorMessage: string = '';

  constructor(
    private studioService: StudioService,
    private router: Router,
    private cdr: ChangeDetectorRef,
    public dialog: MatDialog
  ) { }

  ngOnInit(): void {
    this.getStudios();
  }

  getStudios(): void {
    const cachedStudios = localStorage.getItem('studiosData');
    if (cachedStudios) {
      this.studioList = JSON.parse(cachedStudios);
      this.originalStudioList = this.studioList;
      this.loading = false;
      this.cdr.detectChanges();
    } else {
      this.fetchStudiosFromServer();
    }
  }

  fetchStudiosFromServer(): void {
    this.loading = true;
    this.cdr.detectChanges();
    this.studioService.getStudio().subscribe(
      data => {
        if (data.body && data.body.length > 0) {
          this.studioList = data.body;
          this.originalStudioList = data.body;
          localStorage.setItem('studiosData', JSON.stringify(this.studioList));
        } else {
          this.showErrorDialog('No data found');
        }
        this.loading = false;
        this.cdr.detectChanges();
      },
      error => {
        this.showErrorDialog('Error fetching data');
        console.error('Error fetching studio data:', error);
      }
    );
  }

  filterStudios(): void {
    if (this.filterData.searchTerm.trim() !== '') {
      this.studioList = this.originalStudioList.filter((studio: { name: string }) =>
        studio.name.toLowerCase().includes(this.filterData.searchTerm.toLowerCase())
      );
      this.showSearchCategory = true;
    } else {
      this.studioList = this.originalStudioList;
      this.showSearchCategory = false;
    }
    this.cdr.detectChanges();
  }

  loadStudio(Specialization_id: number): void {
    this.loading = true;
    this.cdr.detectChanges();
    this.studioService.getStudioBySpecialization(Specialization_id).subscribe(
      data => {
        if (data.body && data.body.length > 0) {
          this.loading = false;
          this.cdr.detectChanges();
          this.router.navigate(['/studio-list', Specialization_id]);
        } else {
          this.showErrorDialog('No data found');
        }
      },
      error => {
        this.showErrorDialog('Error fetching data');
        console.error('Error fetching studio by specialization:', error);
      }
    );
  }

  onSearchServiceEntered(searchValue: string): void {
    this.filterData.searchTerm = searchValue.toLowerCase();
    this.filterStudios();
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
    '../../../../../assets/studio-cover-img.jpg',
  ];
}
