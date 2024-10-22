import { Component, OnInit, ChangeDetectorRef, TemplateRef, ViewChild } from '@angular/core';
import { CarServicesService } from '../../services/carservices.service';
import { Router } from '@angular/router';
import { MatDialog } from '@angular/material/dialog';
import { CommonModule } from '@angular/common';
import { SearchComponent } from 'src/app/Components/searchBarComponet/search.component'; // Ensure the path is correct

@Component({
  selector: 'app-carservices-home',
  templateUrl: './carservices-home.component.html',
  styleUrls: ['./carservices-home.component.css'] // Fixed property name from styleUrl to styleUrls
})
export class CarservicesHomeComponent implements OnInit {
  filterData = { searchTerm: '', category: '' };
  carservicesList: any;
  originalCarservicesList: any;
  showSearchCategory: boolean = false;
  loading: boolean = true; 
  @ViewChild('errorDialog') errorDialog!: TemplateRef<any>;
  errorMessage: string = '';

  constructor(
    private carservicesService: CarServicesService, 
    private router: Router,
    private cdr: ChangeDetectorRef,
    public dialog: MatDialog
  ) {}

  ngOnInit(): void {
    this.getCarservicesSpecialization();
  }
  
  getCarservicesSpecialization(): void {
    this.loading = true; // Start the spinner before checking local storage
    const cachedCarservices = localStorage.getItem('carservicesData');
    if (cachedCarservices) {
      this.carservicesList = JSON.parse(cachedCarservices);
      this.originalCarservicesList = this.carservicesList;
      this.loading = false; // Stop the spinner since data is already available
      this.cdr.detectChanges(); // Update the view
    } else {
      this.fetchCarservicesSpecializationFromServer(); // Fetch from server if data is not in local storage
    }
  }
  
  fetchCarservicesSpecializationFromServer(): void {
    this.loading = true; // Ensure the spinner is running while fetching
    this.cdr.detectChanges();
    this.carservicesService.getCarServicesSpecialization().subscribe(
      (data: any) => {
        if (data.body && data.body.length > 0) {
          this.carservicesList = data.body;
          this.originalCarservicesList = data.body;
          console.log('Carservices data fetched:', this.carservicesList); 
          localStorage.setItem('carservicesData', JSON.stringify(this.carservicesList));
        } else {
          this.showErrorDialog('No data found');
        }
        this.loading = false; // Stop the spinner after the fetch is complete
        this.cdr.detectChanges();
      },
      (error: any) => {
        console.error('Error fetching carservices specialization:', error);
        this.showErrorDialog('Error fetching data');
        this.loading = false; // Stop the spinner on error
        this.cdr.detectChanges();
      }
    );
  }
  
  filterCarservices(): void {
    if (this.filterData.searchTerm.trim() !== '') {
      this.carservicesList = this.originalCarservicesList.filter((carservice: { name: string }) =>
        carservice.name.toLowerCase().includes(this.filterData.searchTerm.toLowerCase())
      );
      this.showSearchCategory = true;
    } else {
      this.carservicesList = this.originalCarservicesList;
      this.showSearchCategory = false;
    }
    this.cdr.detectChanges();
  }

  onSearchServiceEntered(searchvalue: string): void {
    this.filterData.searchTerm = searchvalue.toLowerCase();
    this.filterCarservices();
  }
  
  loadCarservices(specialization_id: number): void {
    this.router.navigate(['/carservices-list', specialization_id]); 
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
    'https://img.freepik.com/vector-premium/servicio-automovil-mantenimiento-garaje-mecanico-automoviles-diagnostico-automotriz-centro-reparacion-automoviles-asistencia-vehiculos-taller-reparacion-mecanica-transporte-roto-concepto-vector_440128-963.jpg?w=1480',
  ];
}
