import { ChangeDetectorRef, Component, TemplateRef, ViewChild } from "@angular/core";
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
export class SalonHomeComponent {
  /** Immutable array of salons displayed in the UI */
  salonList: readonly ISalon[] = [];

  /** Immutable backup of the full salon list */
  originalSalonList: readonly ISalon[] = [];

  /** Flags for UI state */
  flags = {
    loading: true, // Indicates whether data is being fetched
  };

  /** Template reference for the error dialog */
  @ViewChild("errorDialog") errorDialog!: TemplateRef<string>;

  /** Error message to display in the error dialog */
  errorMessage: string = "";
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
    this.flags.loading = true; // Show spinner while fetching from server
    this.cdr.detectChanges();
    this.salonService.getSalon().subscribe(
      (data: ISalonApiResponse) => {
        if (data.body && data.body.length > 0) {
          this.salonList = [...data.body]; // Create a new array
          this.originalSalonList = [...data.body]; // Create a new array
          console.log("Salon data fetched:", this.salonList);
          localStorage.setItem("salonData", JSON.stringify(this.salonList));
        } else {
          this.showErrorDialog(this.getLocalizedMessage("noDataFound"));
        }
        this.flags.loading = false; // Hide spinner after data is fetched
        this.cdr.detectChanges();
      },
      (error) => {
        console.error("Error fetching beauty spas:", error);
        this.showErrorDialog(this.getLocalizedMessage("errorFetchingData"));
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
          this.flags.loading = false; // Hide spinner
          this.cdr.detectChanges();
          this.router.navigate(["/salonlist", specializationId]); // Ensure the route is defined correctly
        } else {
          this.showErrorDialog(this.getLocalizedMessage("noDataFound"));
        }
      },
      (error) => {
        console.error("Error fetching salon by specialization:", error);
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
    const messages: { [key: string]: string } = {
      noDataFound: "No data found.",
      errorFetchingData: "Error fetching data.",
    };
    return messages[key] || "An unknown error occurred.";
  }

  /** Immutable array of image paths */
  images: readonly string[] = ["../../../../../assets/salon.jpeg"];
}
