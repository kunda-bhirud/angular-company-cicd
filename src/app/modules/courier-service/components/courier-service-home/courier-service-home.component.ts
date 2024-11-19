import { ChangeDetectorRef, Component, OnInit, TemplateRef, ViewChild } from '@angular/core';
import { CourierServicesService } from '../../services/courier-service.service';
import { Router } from '@angular/router';
import { MatDialog } from '@angular/material/dialog';
import { CommonModule } from '@angular/common';
import { SharedModule } from "../../../Shared/Components/shared/shared.module";
import { ApiResponse, UserType } from '../../courier-service-interface';

/**
 * Component to display and manage courier services on the home page.
 * Provides features such as filtering by search term, displaying courier services,
 * and navigating to service details.
 *
 * Note:
 * - Objects like Nodes, Symbols, etc., are considered immutable outside the component that created them.
 * - Arrays are treated as immutable by default after creation, and their elements are not modified directly.
 */
@Component({
  selector: 'app-courier-service-home',
  standalone: true,
  imports: [SharedModule, CommonModule],
  templateUrl: './courier-service-home.component.html',
  styleUrl: './courier-service-home.component.css'
})
export class CourierServiceHomeComponent implements OnInit {

  /** Filter data model containing search term and category. */
  filterData = { searchTerm: '', category: '' };

  /** List to hold fetched courier services data. Treated as immutable after initial creation. */
  courierServicesList: ReadonlyArray<UserType> = [];  

  /** Backup list to reset filtered data. Treated as immutable after initial creation. */
  originalCourierServicesList: ReadonlyArray<UserType> = [];  

  /** Flag to control the display of search category suggestions */
  showSearchCategory: boolean = false; 
  
  /** Loading state to manage data fetching */
  loading: boolean = true; 

  /** Reference to the error dialog template */
  @ViewChild('errorDialog') errorDialog!: TemplateRef<ApiResponse>;

  /** Message to display in error dialog */
  errorMessage: string = "";

  constructor(
    private courierServicesService: CourierServicesService,
    private router: Router,
    private cdr: ChangeDetectorRef,
    public dialog: MatDialog
  ) {}

  /** Lifecycle hook to initialize component and fetch courier services. */
  ngOnInit(): void {
    this.getCourierServicesSpecialization();
  }

  /** 
   * Fetches courier services data from local storage or server.
   * Uses local storage as a cache to minimize server requests.
   * @note Treats fetched data as immutable, avoiding direct modifications.
   */
  getCourierServicesSpecialization(): void {
    this.loading = true;
    const cachedCourierServices = localStorage.getItem('courierServicesData');
    if (cachedCourierServices) {
      const data = JSON.parse(cachedCourierServices) as ReadonlyArray<UserType>;
      this.courierServicesList = data;
      this.originalCourierServicesList = data;
      this.loading = false;
      this.cdr.detectChanges();
    } else {
      this.fetchCourierServicesSpecializationFromServer();
    }
  }

  /**
   * Makes a server request to fetch courier services data.
   * Updates local storage with fetched data and treats them as immutable.
   */
  fetchCourierServicesSpecializationFromServer(): void {
    this.loading = true;
    this.cdr.detectChanges();
    this.courierServicesService.getCourierServicesSpecialization().subscribe(
      (data: ApiResponse) => {
        if (data.body && data.body.length > 0) {
          const fetchedData = data.body as ReadonlyArray<UserType>;
          this.courierServicesList = fetchedData;
          this.originalCourierServicesList = fetchedData;
          console.log('Courier services data fetched:', this.courierServicesList);
          localStorage.setItem('courierServicesData', JSON.stringify(this.courierServicesList));
        } else {
          this.showErrorDialog('No data found');
        }
        this.loading = false;
        this.cdr.detectChanges();
      },
      (error: ApiResponse) => {
        console.error('Error fetching courier services specialization:', error);
        this.showErrorDialog('Error fetching data');
        this.loading = false;
        this.cdr.detectChanges();
      }
    );
  }

  /** 
   * Filters the courier services list based on search term.
   * Creates a filtered list without altering the original array.
   */
  filterCourierServices(): void {
    if (this.filterData.searchTerm.trim() !== '') {
      this.courierServicesList = this.originalCourierServicesList.filter((courierService: { name: string }) =>
        courierService.name.toLowerCase().includes(this.filterData.searchTerm.toLowerCase())
      );
      this.showSearchCategory = true;
    } else {
      this.courierServicesList = this.originalCourierServicesList;
      this.showSearchCategory = false;
    }
    this.cdr.detectChanges();
  }

  /**
   * Updates the search term and triggers the filter function.
   * @param searchvalue The input search term from the user
   */
  onSearchServiceEntered(searchvalue: string): void {
    this.filterData.searchTerm = searchvalue.toLowerCase();
    this.filterCourierServices();
  }

  /**
   * Navigates to the courier service details page.
   * @param specialization_id The ID of the courier service specialization
   */
  loadCourierServices(specialization_id: number): void {
    this.router.navigate(['/courierService-list', specialization_id]);
  }

  /**
   * Displays an error dialog with a custom message.
   * @param message The error message to display
   */
  showErrorDialog(message: string): void {
    this.loading = false;
    this.cdr.detectChanges();
    this.errorMessage = message;
    this.dialog.open(this.errorDialog);
  }

  /** Closes any open error dialogs. */
  closeErrorDialog(): void {
    this.dialog.closeAll();
  }

  /** Array of image URLs for the courier services */
  images: ReadonlyArray<string> = [
    'https://media.istockphoto.com/id/1218341272/photo/delivery-man-gives-postal-package-to-a-business-customer-who-signs-electronic-signature-pod.jpg?s=612x612&w=0&k=20&c=IufM2q81HqfRbrAHjHd2kiHX8F23I-wFv41m_3Jie0Q=',
  ];
}
