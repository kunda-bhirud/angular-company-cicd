import { Component, Input, OnInit, OnDestroy, ViewChild, TemplateRef, ChangeDetectorRef } from '@angular/core';
import { plywoodService } from '../../services/plywood.service';
import { ActivatedRoute, Router } from '@angular/router';
import { Subscription } from 'rxjs';
import { MatDialog } from '@angular/material/dialog';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-plywood-list', // Update the selector
  standalone: true,
  imports: [CommonModule],
  templateUrl: './plywood-list.component.html', // Update the template URL
  styleUrls: ['./plywood-list.component.css'], // Update the style URL
})

export class PlywoodListComponent implements OnInit, OnDestroy {
  plywoodList: any[] = []; // Rename electricalList to plywoodList
  displayedPlywoodList: any[] = []; // Rename displayedElectricalList to displayedPlywoodList
  plywoodId: any; // Rename electricalId to plywoodId
  isShaking: boolean = false;
  loading: boolean = true;
  dataLoaded: boolean = false;
  private routeSubscription!: Subscription;
  currentPage = 1;
  pageSize = 10; // Number of items to load per page
  totalPages = 2; // Total number of pages based on data length
  @ViewChild('errorDialog') errorDialog!: TemplateRef<any>;
  errorMessage: string = '';
  @Input() images: { url: string }[] = [
    { url: 'https://s3.amazonaws.com/s3hardwareinfo/image1.jpg' },
    { url: 'https://s3.amazonaws.com/s3hardwareinfo/image2.jpg' },
    { url: 'https://s3.amazonaws.com/s3hardwareinfo/image.jpg' }
  ];
  currentIndex = 0;
  autoSwipeInterval: any;
  loadedPages: Set<number> = new Set();

  constructor(
    private route: ActivatedRoute,
    private router: Router,
   private plywoodService:plywoodService, // Update the service
    private cdr: ChangeDetectorRef,
    public dialog: MatDialog
  ) {}

  ngOnInit(): void {
    this.routeSubscription = this.route.paramMap.subscribe((params) => {
      this.plywoodId = params.get('specialization_id');
      this.currentPage = 1;
      this.plywoodList = [];
      this.loadedPages.clear();
      if (this.plywoodId) {
        this.getPlywoodCategory(parseInt(this.plywoodId));
      }
    });
    this.autoSwipeInterval = setInterval(() => {
      this.nextImage();
    }, 3000);
  }

  getPlywoodCategory(categoryId: number): void {
    this.loading = true;
    const cachedCategoryId = localStorage.getItem('categoryId');
    const cachedData = localStorage.getItem('plywoodList');
    if (cachedCategoryId && cachedData && parseInt(cachedCategoryId) === categoryId) {
      this.plywoodList = JSON.parse(cachedData);
      this.loading = false;
      this.dataLoaded = true;
      this.loadPage(1);
    } else {
      this.plywoodService.getPlywoodBySpecialization(categoryId).subscribe(
        (data: any) => {
          this.plywoodList = data.body;
          localStorage.setItem('plywoodList', JSON.stringify(this.plywoodList));
          localStorage.setItem('categoryId', categoryId.toString());
          this.loading = false;
          this.dataLoaded = true;
          this.loadPage(1);
        },
        (error: any) => {
          console.error('Error fetching plywood services by category:', error);
          this.errorMessage = 'Error fetching plywood services by category. Please try again later.';
          this.loading = false;
          this.showErrorDialog(this.errorMessage);
        }
      );
    }
  }

  ngOnDestroy(): void {
    if (this.autoSwipeInterval) {
      clearInterval(this.autoSwipeInterval);
    }
    if (this.routeSubscription) {
      this.routeSubscription.unsubscribe();
    }
    window.removeEventListener('scroll', this.scrollHandler.bind(this));
  }

  goToImage(index: number) {
    this.currentIndex = index;
  }

  nextImage() {
    this.currentIndex = (this.currentIndex + 1) % this.images.length;
  }

  prevImage() {
    this.currentIndex = (this.currentIndex - 1 + this.images.length) % this.images.length;
  }

  loadPage(page: number): void {
    if (page <= this.totalPages && !this.loadedPages.has(page)) {
      const startIndex = (page - 1) * this.pageSize;
      const endIndex = Math.min(page * this.pageSize, this.plywoodList.length);
      const pageData = this.plywoodList.slice(startIndex, endIndex);

      if (page === 1) {
        this.displayedPlywoodList = pageData;
      } else {
        this.displayedPlywoodList = [...this.displayedPlywoodList, ...pageData];
      }

      this.loadedPages.add(page);
    }
  }

  scrollHandler(): void {
    const scrollThreshold = 100;
    const scrollPosition = window.pageYOffset + window.innerHeight;
    const documentHeight = document.documentElement.scrollHeight;

    if (scrollPosition + scrollThreshold >= documentHeight && !this.loading && this.currentPage < this.totalPages) {
      this.currentPage++;
      this.loading = true;
      this.loadPage(this.currentPage);

      setTimeout(() => {
        this.loading = false;
      }, 1000);
    }
  }

  openWhatsAppChat(whatsappNumber: string): void {
    const whatsappUrl = `https://wa.me/${whatsappNumber}`; // Update the URL
    window.open(whatsappUrl, '_blank');
  }

  makePhoneCall(contactNumber: string): void {
    const phoneUrl = `tel:${contactNumber}`; // Update the URL
    window.location.href = phoneUrl;
  }

  showErrorDialog(errorMessage: string): void {
    this.dialog.open(this.errorDialog, {
      data: { message: errorMessage },
    });
  }

  closeErrorDialog(): void {
    this.dialog.closeAll();
  }

  isWeekday(day: string): boolean {
    const date = new Date();
    const dayOfWeek = date.getDay();
    const daysOfWeek = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
    const today = daysOfWeek[dayOfWeek];
    return today !== 'Sunday';
  }

  onGetDirection(address: string): void {
    this.router.navigate(['/map-view'], { queryParams: { address } });
  }

  onMouseOver() {
    this.isShaking = true;
  }

  onMouseOut() {
    this.isShaking = false;
  }
  navigateToPlywoodDetails(plywood: any): void {
    this.plywoodService.setSelectedPlywood(plywood); // Set the selected Plywood in the service
    this.router.navigate(['/plywood-details']); // Navigate to the Plywood details page
   this.loading = true;
  }
  // navigateToPlywoodlList(specializationId: number): void {
  //   this.router.navigate(['/plywood-details', specializationId]);
  //   this.loading = true;
  // }
 
}
