// Import third-party modules
import { CommonModule } from "@angular/common";
import { Component, OnInit, ChangeDetectorRef, TemplateRef, ViewChild } from "@angular/core";
import { MatDialog } from "@angular/material/dialog";
import { ReactiveFormsModule } from "@angular/forms";
import { Router } from "@angular/router";

// Import application modules
import { GoldshopService } from "../../services/goldshop.service";
import { GlodShopApiResponse, GoldshopUserType } from "../../goldshop-interface";
import { SharedModule } from "../../../Shared/Components/shared/shared.module";

/**
 * @class GoldshopHomeComponent
 * @description This component handles the display and filtering of gold shops, with caching 
 * and error handling features.
 */
@Component({
  selector: "app-goldshop-home",
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, SharedModule],
  templateUrl: "./goldshop-home.component.html",
  styleUrls: ["./goldshop-home.component.css"]
})
export class GoldshopHomeComponent implements OnInit {
  filterData = { searchTerm: "", category: "" };

  /**
   * List of gold shops to display. This array is considered immutable outside of this component.
   */
  goldshopsList: readonly GoldshopUserType[] = []; // Immutable after loading
  originalGoldshopsList: readonly GoldshopUserType[] = []; // Immutable after loading

  showSearchCategory = false;
  loading = true;
  
  @ViewChild("errorDialog") errorDialog!: TemplateRef<string>;
  errorMessage = "";

  // Image data for display
  images: readonly string[] = [
    "https://img.freepik.com/free-vector/jewelry-shop-with-people-buy-gold-chain-ring_107791-12202.jpg?ga=GA1.1.1694419571.1727150374&semt=ais_hybrid"
  ];

  constructor(
    private goldshopservice: GoldshopService,
    private router: Router,
    private cdr: ChangeDetectorRef,
    public dialog: MatDialog
  ) { }

  /**
   * Initializes the component by loading the gold shop data.
   */
  ngOnInit(): void {
    this.getGoldshops();
  }

  /**
   * Retrieves gold shop data, either from cache or the server.
   */
  getGoldshops(): void {
    const cachedGoldshops = localStorage.getItem("goldshopsData");
    if (cachedGoldshops) {
      this.goldshopsList = JSON.parse(cachedGoldshops);
      this.originalGoldshopsList = this.goldshopsList;
      this.loading = false;
      this.cdr.detectChanges();
    } else {
      this.fetchGoldshopsFromServer();
    }
  }

  /**
   * Fetches gold shop data from the server.
   * @remarks This method updates the cached data and handles error dialogs for failed requests.
   */
  fetchGoldshopsFromServer(): void {
    this.loading = true;
    this.cdr.detectChanges();
    this.goldshopservice.getGoldshops().subscribe(
      (data: GlodShopApiResponse) => {
        if (data.body && data.body.length > 0) {
          // Mark arrays as immutable by default after creation
          this.goldshopsList = data.body;
          this.originalGoldshopsList = data.body;
          localStorage.setItem("goldshopsData", JSON.stringify(this.goldshopsList));
        } else {
          this.showErrorDialog("No data found");
        }
        this.loading = false;
        this.cdr.detectChanges();
      },
      error => {
        this.showErrorDialog("Error fetching data");
      }
    );
  }

  /**
   * Filters gold shops based on the search term entered by the user.
   * Modifies a filtered array without changing the original list.
   */
  filterGoldshops(): void {
    if (this.filterData.searchTerm.trim() !== "") {
      this.goldshopsList = this.originalGoldshopsList.filter((goldshop: { name: string }) =>
        goldshop.name.toLowerCase().includes(this.filterData.searchTerm.toLowerCase())
      );
      this.showSearchCategory = true;
    } else {
      this.goldshopsList = this.originalGoldshopsList;
      this.showSearchCategory = false;
    }
    this.cdr.detectChanges();
  }

  /**
   * Loads gold shops filtered by specialization.
   * @param specialization_id - The specialization identifier.
   */
  loadGoldshops(specialization_id: number): void {
    this.loading = true;
    this.cdr.detectChanges();
    this.goldshopservice.getGoldshopsBySpecialization(specialization_id).subscribe(
      (data: GlodShopApiResponse) => {
        if (data.body && data.body.length > 0) {
          this.loading = false;
          this.cdr.detectChanges();
          this.router.navigate(["/goldshop-list", specialization_id]);
        } else {
          this.showErrorDialog("No data found");
        }
      },
      error => {
        console.error("Error fetching goldshop by specialization:", error);
        this.showErrorDialog("Error fetching data");
      }
    );
  }

  /**
   * Handles search input and initiates filtering.
   * @param searchValue - The search term entered by the user.
   */
  onSearchServiceEntered(searchValue: string): void {
    this.filterData.searchTerm = searchValue.toLowerCase();
    this.filterGoldshops();
  }

  /**
   * Opens an error dialog with the specified message.
   * @param message - The error message to display.
   */
  showErrorDialog(message: string): void {
    this.loading = false;
    this.cdr.detectChanges();
    this.errorMessage = message;
    this.dialog.open(this.errorDialog);
  }

  /**
   * Closes all open error dialogs.
   */
  closeErrorDialog(): void {
    this.dialog.closeAll();
  }
}
