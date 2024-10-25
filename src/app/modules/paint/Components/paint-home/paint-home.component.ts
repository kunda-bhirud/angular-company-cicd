import { CommonModule } from '@angular/common';
import { SharedModule } from "../../../Shared/Components/shared/shared.module";
import { Component, OnInit, ChangeDetectorRef, TemplateRef, ViewChild } from '@angular/core';
import { Router } from '@angular/router';
import { MatDialog } from '@angular/material/dialog';
import { PaintService } from '../../services/paint.service';
import { ReactiveFormsModule } from '@angular/forms';

@Component({
  selector: 'app-paint-home',
  standalone: true,
  imports: [CommonModule,
    ReactiveFormsModule, SharedModule],
  templateUrl: './paint-home.component.html',
  styleUrls: ['./paint-home.component.css']
})
export class PaintHomeComponent implements OnInit {
// loadPaint(arg0: any) {
// throw new Error('Method not implemented.');
// }
  filterData = { searchTerm: '', category: '' };
  paintList: any;
  originalPaintList: any;
  showSearchCategory: boolean = false;
  loading: boolean = true;
  @ViewChild('errorDialog') errorDialog!: TemplateRef<any>;
  errorMessage: string = '';
  constructor(
    private paintService: PaintService,
    private router: Router,
    private cdr: ChangeDetectorRef,
    public dialog: MatDialog
  ) { }
  ngOnInit(): void {
    this.getPaint();
  }
  getPaint(): void {
    const cachedPaint = localStorage.getItem('paintData');
    if (cachedPaint) {
      this.paintList = JSON.parse(cachedPaint);
      this.originalPaintList = this.paintList;
      this.loading = false;
      this.cdr.detectChanges();
    } else {
      this.fetchPaintFromServer();
    }
  }
  fetchPaintFromServer(): void {
    this.loading = true;
    this.cdr.detectChanges();
    this.paintService.getPaint().subscribe(
      data => {
        if (data.body && data.body.length > 0) {
          this.paintList = data.body;
          this.originalPaintList = data.body;
          localStorage.setItem('electriciansData', JSON.stringify(this.paintList));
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
  filterPaint(): void {
    if (this.filterData.searchTerm.trim() !== '') {
      this.paintList = this.originalPaintList.filter((paint: { name: string }) =>
        paint.name.toLowerCase().includes(this.filterData.searchTerm.toLowerCase())
      );
      this.showSearchCategory = true;
    } else {
      this.paintList = this.originalPaintList;
      this.showSearchCategory = false;
    }
    this.cdr.detectChanges();
  }
  loadPaint(Specialization_id: number): void {
    this.loading = true; // Show spinner
    this.cdr.detectChanges();
    this.paintService.getPaintBySpecialization(Specialization_id).subscribe(
      data => {
        if (data.body && data.body.length > 0) {
          this.loading = false; // Hide spinner
          this.cdr.detectChanges();
          this.router.navigate(['/paint-list', Specialization_id]);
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
  




  onSearchServiceEntered(searchText: string) {
    // Handle the search text here
    console.log(searchText); // You can process or log the search text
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
    '../../../../../assets/AATT-What-do-painters-and-decorators-do.jpg'
  ];

}
