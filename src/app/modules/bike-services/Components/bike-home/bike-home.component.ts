import { CommonModule } from "@angular/common";
import { Component, OnInit, ChangeDetectorRef, TemplateRef, ViewChild } from "@angular/core";
import { ReactiveFormsModule } from "@angular/forms";
import { Router } from "@angular/router";
import { MatDialog } from "@angular/material/dialog";

import { BikeService } from "../../Services/bike.service";
import { IBikeUser } from "../../bike-interfaces";
import { SharedModule } from "../../../Shared/Components/shared/shared.module";


/**
 * Component representing the Bike Home page.
 * @class BikeHomeComponent
 */
@Component({
  selector: 'app-bike-home',
  standalone: true,
  imports: [CommonModule,
    ReactiveFormsModule, SharedModule],
  templateUrl: './bike-home.component.html',
  styleUrls: ['./bike-home.component.css']
})
export class BikeHomeComponent implements OnInit {
  filterData = { searchTerm: '', category: '' };
  bikeList: IBikeUser[] = [];
  originalBikeList: IBikeUser[] = [];
  showSearchCategory: boolean = false;
  loading: boolean = true;
  @ViewChild('errorDialog') errorDialog!: TemplateRef<string>;
  errorMessage: string = '';
  images: string[] = [
    '../../../../../assets/web-banner.webp'
  ];

    /**
   * Initializes a new instance of the BikeHomeComponent.
   * @param bikeService Service to fetch bike data.
   * @param router Angular router for navigation.
   * @param cdr Change detector reference for manual change detection.
   * @param dialog Material dialog service for modal dialogs.
   */
  constructor(
    private bikeService: BikeService,
    private router: Router,
    private cdr: ChangeDetectorRef,
    public dialog: MatDialog
  ) { }

  ngOnInit(): void {
    this.getBike();
  }

   /**
   * Retrieves bike data from local storage if available; otherwise, fetches from server.
   */
  getBike(): void {
    const cachedBike = localStorage.getItem('bikeData');
    if (cachedBike) {
      this.bikeList = JSON.parse(cachedBike);
      this.originalBikeList = this.bikeList;
      this.loading = false;
      this.cdr.detectChanges();
    } else {
      this.fetchBikeFromServer();
    }
  }

  fetchBikeFromServer(): void {
    this.loading = true;
    this.cdr.detectChanges();
    this.bikeService.getBike().subscribe(
      response => {
        console.log('API Data:', response);
        if (response && response.body && response.body.length > 0) {
          this.bikeList = response.body;
          this.originalBikeList = response.body;
          localStorage.setItem('bikeData', JSON.stringify(this.bikeList));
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

  loadBike(Specialization_id: number): void {
   this.loading = true;
    this.cdr.detectChanges();
    this.bikeService.getBikeBySpecialization(Specialization_id).subscribe(
      data => {
        if (data && data.body.length > 0) {
        this.loading = false;
          this.cdr.detectChanges();
          this.router.navigate(['/bike-list', Specialization_id]);
        } else {
          this.showErrorDialog('No data found');
        }
      },
      error => {
        console.error('Error fetching bike by specialization:', error);
        this.showErrorDialog('Error fetching data');

      }
    );
  }





   /**
   * Handles the search input entered by the user.
   * @param searchText - The search text entered by the user.
   */
   onSearchServiceEntered(searchText: string): void {
    console.log(searchText);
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



}



