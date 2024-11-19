import { CommonModule } from '@angular/common';
import { ReactiveFormsModule } from '@angular/forms';
import { Component, OnInit, ChangeDetectorRef, TemplateRef, ViewChild } from '@angular/core';
import { Router } from '@angular/router';
import { MatDialog } from '@angular/material/dialog';
import { SharedModule } from "../../../Shared/Components/shared/shared.module";
import { StainlessSteelService } from '../../services/stainless-steel.service';
import { UserType, ApiResponse } from '../../stainless-steel-interface';

/**
 * Component responsible for displaying the homepage of stainless steel services.
 */
@Component({
  selector: 'app-stainless-steel-home',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    SharedModule
  ],
  templateUrl: './stainless-steel-home.component.html',
  styleUrls: ['./stainless-steel-home.component.css']
})
export class StainlessSteelHomeComponent implements OnInit {
  /** Object holding filter data like search term and category */
  filterData = { searchTerm: "", category: "" };

  /** Array containing stainless steel services */
  stainlessSteelList: readonly UserType[] = [];

  /** Original list of stainless steel services used for reset and search */
  originalStainlessSteelServicesList: readonly UserType[] = [];

  /** Boolean flag for toggling search category visibility */
  showSearchCategory: boolean = false;

  /** Loading state to indicate data fetch in progress */
  loading: boolean = true;

  /** Reference to error dialog template */
  @ViewChild('errorDialog') errorDialog!: TemplateRef<UserType>;

  /** Holds error message for display */
  errorMessage: string = "";

  constructor(
    private stainlessSteelService: StainlessSteelService,
    private router: Router,
    private cdr: ChangeDetectorRef,
    public dialog: MatDialog,
  ) {}

  /**
   * Initialize component and fetch stainless steel services.
   */
  ngOnInit(): void {
    this.getStainlessSteelServices();
  }

  /**
   * Attempts to retrieve stainless steel services from cache; if unavailable, fetches from server.
   */
  getStainlessSteelServices(): void {
    const cachedStainlessSteelServices = localStorage.getItem('stainlessSteelServicesData');
    if (cachedStainlessSteelServices) {
      this.stainlessSteelList = JSON.parse(cachedStainlessSteelServices);
      this.originalStainlessSteelServicesList = this.stainlessSteelList;
      this.loading = false;
      this.cdr.detectChanges();
    } else {
      this.fetchStainlessSteelServicesFromServer();
    }
  }

  /**
   * Fetches stainless steel services data from the server.
   */
  fetchStainlessSteelServicesFromServer(): void {
    this.loading = true;
    this.cdr.detectChanges();
    this.stainlessSteelService.getStainlessSteels().subscribe(
      (data: ApiResponse) => {
        if (data.body && data.body.length > 0) {
          this.stainlessSteelList = [...data.body];
          this.originalStainlessSteelServicesList = [...data.body];
          localStorage.setItem('stainlessSteelServicesData', JSON.stringify(this.stainlessSteelList));
        } else {
          this.showErrorDialog("No data found");
        }
        this.loading = false;
        this.cdr.detectChanges();
      },
      (error) => {
        console.error("Error fetching stainless steel services:", error);
        this.showErrorDialog("Error fetching data");
      }
    );
  }

  /**
   * Filters the stainless steel list based on search term.
   */
  filterStainlessSteelServices(): void {
    if (this.filterData.searchTerm.trim() !== "") {
      this.stainlessSteelList = this.originalStainlessSteelServicesList.filter(
        (service: { name: string }) =>
          service.name.toLowerCase().includes(this.filterData.searchTerm.toLowerCase())
      );
      this.showSearchCategory = true;
    } else {
      this.stainlessSteelList = this.originalStainlessSteelServicesList;
      this.showSearchCategory = false;
    }
    this.cdr.detectChanges();
  }

  /**
   * Loads stainless steel services based on specialization ID.
   * @param specializationId - ID of the specialization to filter by
   */
  loadStainlessSteel(specializationId: number): void {
    this.loading = true;
    this.cdr.detectChanges();
    this.stainlessSteelService.getStainlessSteelBySpecialization(specializationId).subscribe(
      (data: ApiResponse) => {
        if (data.body && data.body.length > 0) {
          this.loading = false;
          this.cdr.detectChanges();
          this.router.navigate(['/stainless-steel-list', specializationId]);
        } else {
          this.showErrorDialog("No data found");
        }
      },
      (error) => {
        console.error("Error fetching stainless steel by specialization:", error);
        this.showErrorDialog("Error fetching data");
      }
    );
  }

  /**
   * Triggers filtering when search term is entered.
   * @param searchValue - The search term entered by the user
   */
  onSearchServiceEntered(searchValue: string): void {
    this.filterData.searchTerm = searchValue.toLowerCase();
    this.filterStainlessSteelServices();
  }

  /**
   * Displays an error dialog with a specified message.
   * @param message - The error message to be displayed
   */
  showErrorDialog(message: string): void {
    this.loading = false;
    this.cdr.detectChanges();
    this.errorMessage = message;
    this.dialog.open(this.errorDialog);
  }

  /**
   * Closes the currently open error dialog.
   */
  closeErrorDialog(): void {
    this.dialog.closeAll();
  }

  /** Array of image URLs for stainless steel services. */
  images: readonly string[] = [
    "https://img.freepik.com/premium-photo/stack-metal-rods-factory_1001175-24296.jpg?ga=GA1.1.1694419571.1727150374&semt=ais_hybrid"
  ];
}
