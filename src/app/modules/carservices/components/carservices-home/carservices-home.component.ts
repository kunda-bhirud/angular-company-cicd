import { Component, OnInit, ChangeDetectorRef, TemplateRef, ViewChild } from '@angular/core';
import { CarServicesService } from '../../services/carservices.service';
import { Router } from '@angular/router';
import { MatDialog } from '@angular/material/dialog';

import { UserType,ApiResponse } from '../../carservice-interface';

@Component({
  selector: 'app-carservices-home',
  templateUrl: './carservices-home.component.html',
  styleUrls: ['./carservices-home.component.css'] 
})
export class CarservicesHomeComponent implements OnInit {
  filterData = { searchTerm: '', category: '' };
  carservicesList: UserType[] = [];
  originalCarservicesList: UserType[] = [];
  showSearchCategory: boolean = false;
  loading: boolean = true; 
  @ViewChild('errorDialog') errorDialog!: TemplateRef<string>;
  errorMessage: string = '';

   /**
   * Constructor for CarservicesHomeComponent.
   * Initializes services for car services, router navigation, change detection, and dialog handling.
   * @param carservicesService Service to fetch car services data.
   * @param router Router service for navigation.
   * @param cdr ChangeDetectorRef for manual change detection.
   * @param dialog MatDialog for error dialog display.
   */
  constructor(
    private carservicesService: CarServicesService, 
    private router: Router,
    private cdr: ChangeDetectorRef,
    public dialog: MatDialog
  ) {}

   /**
   * Lifecycle hook that is called after data-bound properties are initialized.
   * Calls the method to fetch car services specialization data.
   */
  ngOnInit(): void {
    this.getCarservicesSpecialization();
  }
  
  /**
   * Fetches car services specialization data.
   * Attempts to retrieve data from local storage first; if unavailable, fetches from server.
   */
  getCarservicesSpecialization(): void {
    this.loading = true; 
    const cachedCarservices = localStorage.getItem('carservicesData');
    if (cachedCarservices) {
      this.carservicesList = JSON.parse(cachedCarservices)as UserType[];
      this.originalCarservicesList = this.carservicesList;
      this.loading = false; 
      this.cdr.detectChanges(); 
    } else {
      this.fetchCarservicesSpecializationFromServer(); // Fetch from server if data is not in local storage
    }
  }
  
   
  /**
   * Fetches car services specialization data from the server.
   * Updates the local storage and UI with fetched data or shows an error dialog on failure.
   */
  fetchCarservicesSpecializationFromServer(): void {
    this.loading = true; // Ensure the spinner is running while fetching
    this.cdr.detectChanges();
    this.carservicesService.getCarServicesSpecialization().subscribe(
      (data: ApiResponse) => {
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
      (error: string) => {
        console.error('Error fetching carservices specialization:', error);
        this.showErrorDialog('Error fetching data');
        this.loading = false; // Stop the spinner on error
        this.cdr.detectChanges();
      }
    );
  }
  
    /**
   * Filters car services list based on the search term.
   * If the search term is empty, the original list is restored.
   */
  filterCarservices(): void {
    if (this.filterData.searchTerm.trim() !== '') {
      this.carservicesList = this.originalCarservicesList.filter((carservice: UserType)=>
        carservice.name.toLowerCase().includes(this.filterData.searchTerm.toLowerCase())
      );
      this.showSearchCategory = true;
    } else {
      this.carservicesList = this.originalCarservicesList;
      this.showSearchCategory = false;
    }
    this.cdr.detectChanges();
  }

    /**
   * Triggers the car services filter on search input change.
   * @param searchvalue The search term entered by the user.
   */
  onSearchServiceEntered(searchvalue: string): void {
    this.filterData.searchTerm = searchvalue.toLowerCase();
    this.filterCarservices();
  }
  
 /**
   * Navigates to the car services list based on the given specialization ID.
   * @param specialization_id ID of the car service specialization.
   */
  loadCarservices(specialization_id: number): void {
    this.router.navigate(['/carservices-list', specialization_id]); 
  }

  
  /**
   * Shows an error dialog with the specified message.
   * @param message The error message to display.
   */
  showErrorDialog(message: string): void {
    this.loading = false; // Hide spinner
    this.cdr.detectChanges();
    this.errorMessage = message;
    this.dialog.open(this.errorDialog);
  }

  /**
   * Closes any open error dialog when the user dismisses it.
   */
  closeErrorDialog(): void {
    this.dialog.closeAll();
  }

  images: string[] = [
    'https://img.freepik.com/vector-premium/servicio-automovil-mantenimiento-garaje-mecanico-automoviles-diagnostico-automotriz-centro-reparacion-automoviles-asistencia-vehiculos-taller-reparacion-mecanica-transporte-roto-concepto-vector_440128-963.jpg?w=1480',
  ];
}
