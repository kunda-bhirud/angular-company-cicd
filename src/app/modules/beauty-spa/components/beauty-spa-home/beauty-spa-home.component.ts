import { ChangeDetectorRef, Component, TemplateRef, ViewChild } from '@angular/core';
import { BeautySpaService } from '../../services/beauty-spa.service';
import { ActivatedRoute, Router } from '@angular/router';
import { MatDialog } from '@angular/material/dialog';

@Component({
  selector: 'app-beauty-spa-home',
  templateUrl: './beauty-spa-home.component.html',
  styleUrls: ['./beauty-spa-home.component.css']
})
export class BeautySpaHomeComponent {
  beautySpaList: any;
  originalBeautySpaList: any;
  loading: boolean = true; // Use this flag for showing spinner
  @ViewChild('errorDialog') errorDialog!: TemplateRef<any>;
  errorMessage: string = '';

  constructor(
    private route: ActivatedRoute, 
    private router: Router, 
    private beautySpaService: BeautySpaService,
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
    this.beautySpaService.getBeautySpaData().subscribe(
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
        console.error('Error fetching beauty spas:', error);
        this.showErrorDialog('Error fetching data');
      }
    );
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
