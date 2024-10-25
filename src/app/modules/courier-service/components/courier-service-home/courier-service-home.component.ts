import { ChangeDetectorRef, Component, OnInit, TemplateRef, ViewChild } from '@angular/core';
import { CourierServicesService } from '../../services/courier-service.service';
import { Router } from '@angular/router';
import { MatDialog } from '@angular/material/dialog';
import { CommonModule } from '@angular/common';
import { SearchComponent } from 'src/app/Components/searchBarComponet/search.component';
import { SharedModule } from "../../../Shared/Components/shared/shared.module";

@Component({
  selector: 'app-courier-service-home',
  standalone: true,
  imports: [SharedModule, CommonModule],
  templateUrl: './courier-service-home.component.html',
  styleUrl: './courier-service-home.component.css'
})

export class CourierServiceHomeComponent implements OnInit {
  // Data model for filter criteria
  filterData = { searchTerm: '', category: '' };

  // Lists to hold courier services data
  courierServicesList: any;
  originalCourierServicesList: any;

  // Control flags
  showSearchCategory: boolean = false; // Determines if search categories should be displayed
  loading: boolean = true; // Loading state for data fetching

  // Error handling variables
  @ViewChild('errorDialog') errorDialog!: TemplateRef<any>;
  errorMessage: string = '';

  constructor(
    private courierServicesService: CourierServicesService, // Service for fetching courier data
    private router: Router, // Router for navigation
    private cdr: ChangeDetectorRef, // Change detector reference for manually triggering change detection
    public dialog: MatDialog // Dialog service for displaying modals
  ) {}

  // Lifecycle hook that initializes the component
  ngOnInit(): void {
    this.getCourierServicesSpecialization(); // Load courier services on component initialization
  }

  // Fetch courier services specialization data, either from local storage or server
  getCourierServicesSpecialization(): void {
    this.loading = true;
    const cachedCourierServices = localStorage.getItem('courierServicesData');
    if (cachedCourierServices) {
      // Load data from local storage if available
      this.courierServicesList = JSON.parse(cachedCourierServices);
      this.originalCourierServicesList = this.courierServicesList;
      this.loading = false;
      this.cdr.detectChanges(); // Trigger change detection
    } else {
      // Fetch data from server if not available locally
      this.fetchCourierServicesSpecializationFromServer();
    }
  }

  // Fetch courier services specialization data from the server
  fetchCourierServicesSpecializationFromServer(): void {
    this.loading = true;
    this.cdr.detectChanges(); // Manually trigger change detection
    this.courierServicesService.getCourierServicesSpecialization().subscribe(
      (data: any) => {
        if (data.body && data.body.length > 0) {
          // If data is available, store it in component variables
          this.courierServicesList = data.body;
          this.originalCourierServicesList = data.body;
          console.log('Courier services data fetched:', this.courierServicesList); 
          // Cache the fetched data in local storage
          localStorage.setItem('courierServicesData', JSON.stringify(this.courierServicesList));
        } else {
          // Show error dialog if no data is found
          this.showErrorDialog('No data found');
        }
        this.loading = false;
        this.cdr.detectChanges(); // Trigger change detection
      },
      (error: any) => {
        // Handle errors in fetching data
        console.error('Error fetching courier services specialization:', error);
        this.showErrorDialog('Error fetching data');
        this.loading = false;
        this.cdr.detectChanges(); // Trigger change detection
      }
    );
  }

  // Filter courier services based on search criteria
  filterCourierServices(): void {
    if (this.filterData.searchTerm.trim() !== '') {
      // Filter the original list to match the search term
      this.courierServicesList = this.originalCourierServicesList.filter((courierService: { name: string }) =>
        courierService.name.toLowerCase().includes(this.filterData.searchTerm.toLowerCase())
      );
      this.showSearchCategory = true; // Display search category suggestions
    } else {
      // Reset the list if no search term is entered
      this.courierServicesList = this.originalCourierServicesList;
      this.showSearchCategory = false;
    }
    this.cdr.detectChanges(); // Trigger change detection
  }

  // Update search term and filter the list accordingly
  onSearchServiceEntered(searchvalue: string): void {
    this.filterData.searchTerm = searchvalue.toLowerCase();
    this.filterCourierServices();
  }

  // Navigate to the courier service details page based on the specialization ID
  loadCourierServices(specialization_id: number): void {
    this.router.navigate(['/courierService-list', specialization_id]); 
  }

  // Display an error dialog with a given message
  showErrorDialog(message: string): void {
    this.loading = false;
    this.cdr.detectChanges(); // Trigger change detection
    this.errorMessage = message;
    this.dialog.open(this.errorDialog); // Open the error dialog
  }

  // Close any open error dialogs
  closeErrorDialog(): void {
    this.dialog.closeAll();
  }

  // Array of image URLs for the courier services
  images: string[] = [
    'https://media.istockphoto.com/id/1218341272/photo/delivery-man-gives-postal-package-to-a-business-customer-who-signs-electronic-signature-pod.jpg?s=612x612&w=0&k=20&c=IufM2q81HqfRbrAHjHd2kiHX8F23I-wFv41m_3Jie0Q=',
  ];
}
