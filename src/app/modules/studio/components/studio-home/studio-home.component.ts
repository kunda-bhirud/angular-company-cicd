import { Component, OnInit, ChangeDetectorRef, TemplateRef, ViewChild } from "@angular/core";
import { Router } from "@angular/router";
import { MatDialog } from "@angular/material/dialog";
import { StudioService } from "../../services/studio.service";
import { UserType, ApiResponse } from "../../studio-interface";

/**
 * Component for displaying the home page of the studio.
 * Handles studio fetching, filtering, and error dialogs.
 */
@Component({
  selector: "app-studio-home",
  templateUrl: "./studio-home.component.html",
  styleUrls: ["./studio-home.component.css"]
})
export class StudioHomeComponent implements OnInit {
  /** 
   * Object to store filter criteria (search term and category). 
   * The object is immutable outside the component. 
   */
  filterData = { searchTerm: "", category: "" }; 

  /** 
   * Array to hold the list of studios. This is immutable by default after initialization.
   */
  studioList: UserType[] = []; 

  /** 
   * A reference to the original list of studios, used to reset the filter. Immutable after initialization.
   */
  originalStudioList: UserType[] = []; 

  /**
   * Flag to control the visibility of the search category section.
   * True if a search term is entered, false otherwise.
   */
  showSearchCategory = false; 

  /**
   * Flag to indicate whether data is still loading.
   * This flag should be set to false once data has been loaded or an error occurs.
   */
  loading = true;

  /** 
   * Reference to the error dialog template.
   * This template should not be mutated outside this component.
   */
  @ViewChild("errorDialog") errorDialog!: TemplateRef<any>;

  /** 
   * Variable to hold error messages to be displayed in the dialog.
   * Immutable after being set to an error message.
   */
  errorMessage = "";

  constructor(
    private studioService: StudioService, 
    private router: Router, 
    private cdr: ChangeDetectorRef, 
    public dialog: MatDialog 
  ) {}

  /**
   * Lifecycle hook that is executed when the component is initialized.
   * Fetches studios from either cache or the server.
   */
  ngOnInit() : void {
    this.getStudios();
  }

  /**
   * Retrieves studios from the cache if available, otherwise fetches from the server.
   */
 getStudios() {
  this.loading = true;

  this.studioService.getStudio().subscribe(
    data => {
      if (data.body && data.body.length > 0) {
        this.studioList = data.body;
        this.originalStudioList = data.body;

        // update cache
        localStorage.setItem("studiosData", JSON.stringify(this.studioList));
      } else {
        this.showErrorDialog("No data found");
      }

      this.loading = false;
      this.cdr.detectChanges();
    },
    error => {
      console.error(error);

      // if API fails → use cache
      const cachedStudios = localStorage.getItem("studiosData");
      if (cachedStudios) {
        this.studioList = JSON.parse(cachedStudios);
        this.originalStudioList = this.studioList;
      } else {
        this.showErrorDialog("Error fetching data");
      }

      this.loading = false;
      this.cdr.detectChanges();
    }
  );
}

onImgError(event: Event) {
  const element = event.target as HTMLImageElement;
  element.src = 'assets/studio.png'; // your fallback path
}

  /**
   * Fetches the studios from the server using the StudioService.
   * If data is successfully retrieved, it is stored in localStorage.
   * Shows an error dialog if no data is found or if an error occurs.
   */
  fetchStudiosFromServer() {
    this.loading = true;
    this.cdr.detectChanges();
    this.studioService.getStudio().subscribe(
      data => {
        if (data.body && data.body.length > 0) {
          this.studioList = data.body;
          this.originalStudioList = data.body;
          localStorage.setItem("studiosData", JSON.stringify(this.studioList));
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
   * Filters the studios based on the search term entered by the user.
   * If the search term is empty, it resets the studio list.
   */
  filterStudios() {
    if (this.filterData.searchTerm.trim() !== "") {
      this.studioList = this.originalStudioList.filter((studio: { name: string }) =>
        studio.name.toLowerCase().includes(this.filterData.searchTerm.toLowerCase())
      );
      this.showSearchCategory = true;
    } else {
      this.studioList = this.originalStudioList;
      this.showSearchCategory = false;
    }
    this.cdr.detectChanges();
  }

  /**
   * Loads studios based on a specific specialization.
   * Navigates to the studio list page based on specialization ID if studios are found.
   * Shows an error dialog if no studios are found or an error occurs.
   * 
   * @param Specialization_id - The specialization ID to filter studios by.
   */
  loadStudio(Specialization_id: number) {
    this.loading = true;
    this.cdr.detectChanges();
    this.studioService.getStudioBySpecialization(Specialization_id).subscribe(
      data => {
        if (data.body && data.body.length > 0) {
          this.loading = false;
          this.cdr.detectChanges();
          this.router.navigate(["/studio-list", Specialization_id]);
        } else {
          this.showErrorDialog("No data found");
        }
      },
      error => {
        this.showErrorDialog("Error fetching data");
      }
    );
  }

  /**
   * Handles the search term entered by the user in the search input.
   * Updates the search term in the filter data and calls the filtering function.
   * 
   * @param searchValue - The search term entered by the user.
   */
  onSearchServiceEntered(searchValue: string) {
    this.filterData.searchTerm = searchValue.toLowerCase();
    this.filterStudios();
  }

  /**
   * Displays an error dialog with the given error message.
   * Sets the `loading` flag to false and updates the error message.
   * 
   * @param message - The error message to display.
   */
  showErrorDialog(message: string) {
    this.loading = false;
    this.cdr.detectChanges();
    this.errorMessage = message;
    this.dialog.open(this.errorDialog);
  }

  /**
   * Closes any open error dialog.
   */
  closeErrorDialog() {
    this.dialog.closeAll();
  }

  /**
   * Array of image URLs for the studio home component.
   * These images should be treated as immutable after initialization.
   */
  images: string[] = [
    "../../../../../assets/studio-cover-img.jpg"
  ];
}
