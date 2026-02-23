import { ChangeDetectorRef, Component, TemplateRef, ViewChild, OnInit } from "@angular/core";
import { SalonService } from "../../services/salon.service";
import { ActivatedRoute, Router } from "@angular/router";
import { MatDialog } from "@angular/material/dialog";
import { ISalon, ISalonApiResponse } from "../../salon-interface";

/**
 * Represents the Salon Home Component that handles fetching and displaying
 * salon data, including error handling and navigation.
 */
@Component({
  selector: "app-salon-home",
  templateUrl: "./salon-home.component.html",
  styleUrls: ["./salon-home.component.css"],
})
export class SalonHomeComponent implements OnInit {
  /** Immutable array of salons displayed in the UI */
  salonList: readonly ISalon[] = [];

  /** Immutable backup of the full salon list */
  originalSalonList: readonly ISalon[] = [];
showSearchCategory = false;
filterData: any = {};



  /** Flags for UI state */
  flags = {
    loading: true, // Indicates whether data is being fetched
  };

  /** Template reference for the error dialog */
  @ViewChild("errorDialog") errorDialog!: TemplateRef<string>;

  /** Error message to display in the error dialog */
  errorMessage = "";
loading: undefined;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private salonService: SalonService,
    private cdr: ChangeDetectorRef,
    public dialog: MatDialog
  ) {}

  /**
   * Lifecycle hook to initialize the component and fetch salon data.
   */
  ngOnInit() {
    this.getSalon();
    this.originalSalonList = [...this.salonList]; // store original list
  }

  // ✅ ADD YOUR METHOD HERE (inside the class)
onSearchSalonEntered(searchText: string) {
  if (!searchText) {
    this.salonList = [...this.originalSalonList];
    return;
  }

  this.salonList = this.originalSalonList.filter(item =>
    item.name.toLowerCase().includes(searchText.toLowerCase())
  );
}
onImgError(event: any) {
  event.target.src = 'assets/barbershop.png';
}

  /**
   * Fetches salon data from local storage if available, or from the server otherwise.
   */
  getSalon() {
    const cachedSalon = localStorage.getItem("salonData");
    if (cachedSalon) {
      const salonData = JSON.parse(cachedSalon) as ISalon[];
      this.salonList = [...salonData]; // Create a new array to preserve immutability
      this.originalSalonList = [...salonData]; // Create a new array to preserve immutability
      this.flags.loading = false; // Hide spinner since data is already cached
      this.cdr.detectChanges();
    } else {
      this.fetchSalonFromServer();
    }
  }

  /**
   * Fetches salon data from the server and updates the UI.
   * If an error occurs or no data is found, displays an error dialog.
   */
 fetchSalonFromServer() {
  this.flags.loading = true; // Show spinner
  this.cdr.detectChanges();

  this.salonService.getSalon().subscribe(
    (data: any) => {
      try {
        // Access the specializations array from body
        const specializations = data?.body?.specializations;

        // Keep the same if condition as before
        if (data.body && specializations && specializations.length > 0) {
          this.salonList = [...specializations]; // Update UI
          this.originalSalonList = [...specializations]; // Backup copy

          // Store array in localStorage
          localStorage.setItem("salonData", JSON.stringify(specializations));
        } else {
          this.showErrorDialog(this.getLocalizedMessage("noDataFound"));
        }
      } catch (err) {
        console.error("Error parsing salon data:", err);
        this.showErrorDialog("Invalid data format from backend");
      } finally {
        this.flags.loading = false; // Hide spinner
        this.cdr.detectChanges();
      }
    },
    (error: any) => {
      console.error("Server error:", error);
      this.showErrorDialog(this.getLocalizedMessage("errorFetchingData"));
      this.flags.loading = false;
      this.cdr.detectChanges();
    }
  );
}

  /**
   * Loads salons filtered by specialization and navigates to the salon list page.
   * @param specializationId - The ID of the specialization to filter salons by.
   */
 loadSalon(specializationId: number) {
  this.flags.loading = true; // Show spinner
  this.cdr.detectChanges();

  this.salonService.getSalonSpecialization(specializationId).subscribe(
    (data: ISalonApiResponse) => {
      if (data.body && data.body.length > 0) {
        this.flags.loading = false; 
        this.cdr.detectChanges();
        this.router.navigate(["/salonlist", specializationId]);
      } else {
        this.showErrorDialog(this.getLocalizedMessage("noDataFound"));
      }
    },
    (error) => {
      this.showErrorDialog(this.getLocalizedMessage("errorFetchingData"));
    }
  );
}
  /**
   * Displays an error dialog with the given message.
   * @param message - The error message to display.
   */
  showErrorDialog(message: string) {
    this.flags.loading = false; // Hide spinner
    this.cdr.detectChanges();
    this.errorMessage = message;
    this.dialog.open(this.errorDialog);
  }

  /**
   * Closes any open error dialog.
   */
  closeErrorDialog(): void {
    this.dialog.closeAll();
  }

  /**
   * Retrieves a localized message for the given key from the localization file.
   * @param key - The key for the message to retrieve.
   * @returns The localized message as a string.
   */
  private getLocalizedMessage(key: string): string {
    const messages: Record<string, string> = {
      noDataFound: "No data found.",
      errorFetchingData: "Error fetching data.",
    };
    return messages[key] || "An unknown error occurred.";
  }

  /** Immutable array of image paths */
  images: readonly string[] = ["../../../../../assets/salon.jpeg"];
}
