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
  ) {}

  ngOnInit(): void {
    this.getStudio();
  }

  getStudio(): void {
    const cachedStudio = localStorage.getItem('studiosData');
    if (cachedStudio) {
      this.studioList = JSON.parse(cachedStudio);
      this.originalStudioList = this.studioList;
      this.loading = false; 
      this.cdr.detectChanges();
    } else {
      this.fetchStudioFromServer();
    }
  }

  fetchStudioFromServer(): void {
    this.loading = true; 
    this.cdr.detectChanges();
    this.studioService.getStudio().subscribe(
      (data: any) => {
        if (data.body && data.body.length > 0) {
          this.studioList = data.body;
          this.originalStudioList = data.body;
          localStorage.setItem('studioData', JSON.stringify(this.studioList));
        } else {
          this.showErrorDialog('No data found');
        }
        this.loading = false; 
        this.cdr.detectChanges();
      },
      (error: any) => {
        console.error('Error fetching studio:', error);
        this.showErrorDialog('Error fetching data');
      }
    );
  }

  filterStudio(): void {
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

  onSearchServiceEntered(searchvalue: string): void {
    this.filterData.searchTerm = searchvalue.toLowerCase();
    this.filterStudio();
  }

  loadStudio(specialization_id: number): void {
    this.router.navigate(['/studio-list', specialization_id]); 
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
