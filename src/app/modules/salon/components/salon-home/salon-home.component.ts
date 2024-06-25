import { ChangeDetectorRef, Component, TemplateRef, ViewChild } from '@angular/core';
import { SalonService } from '../../services/salon.service';
import { ActivatedRoute, Router } from '@angular/router';
import { MatDialog } from '@angular/material/dialog';

@Component({
  selector: 'app-salon-home',
  templateUrl: './salon-home.component.html',
  styleUrls: ['./salon-home.component.css']
})
export class SalonHomeComponent {
  salonList: any;
  originalSalonList: any;
  loading: boolean = true; // Use this flag for showing spinner
  @ViewChild('errorDialog') errorDialog!: TemplateRef<any>;
  errorMessage: string = '';

  constructor(
    private route: ActivatedRoute, 
    private router: Router, 
    private salonService: SalonService,
    private cdr: ChangeDetectorRef,
    public dialog: MatDialog
  ) { }
  
  ngOnInit(): void {
    this.getSalon();
  }
  
  getSalon(): void {
    const cachedSalon = localStorage.getItem('salonData');
    if (cachedSalon) {
      this.salonList = JSON.parse(cachedSalon);
      this.originalSalonList = this.salonList;
      this.loading = false; // Hide spinner since data is already cached
      this.cdr.detectChanges();
    } else {
      this.fetchSalonFromServer();
    }
  }
  
  fetchSalonFromServer(): void {
    this.loading = true; // Show spinner while fetching from server
    this.cdr.detectChanges();
    this.salonService.getSalon().subscribe(
      data => {
        if (data.body && data.body.length > 0) {
          this.salonList = data.body;
          this.originalSalonList = data.body;
          console.log('Salon data fetched:', this.salonList);
          localStorage.setItem('salonData', JSON.stringify(this.salonList));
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

  loadSalon(specializationId: any): void {
    this.loading = true; // Show spinner
    this.cdr.detectChanges();
    this.salonService.getSalonSpecialization(specializationId).subscribe(
      data => {
        if (data.body && data.body.length > 0) {
          this.loading = false; // Hide spinner
          this.cdr.detectChanges();
          this.router.navigate(['/salonlist', specializationId]); // Ensure the route is defined correctly
        } else {
          this.showErrorDialog('No data found');
        }
      },
      error => {
        console.error('Error fetching salon by specialization:', error);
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
    '../../../../../assets/salon.jpeg'
  ];
}
