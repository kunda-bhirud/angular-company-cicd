import { Component, Input, OnInit, OnDestroy, ViewChild, TemplateRef, ChangeDetectorRef } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { Subscription } from 'rxjs';
import { MatDialog } from '@angular/material/dialog';
import { CommonModule } from '@angular/common';

import { plywoodService } from '../../services/plywood.service';
import { IPlywood, IPlywoodApiResponse } from '../../plywood-interface';

@Component({
  selector: 'app-plywood-list', 
  standalone: true,
  imports: [CommonModule],
  templateUrl: './plywood-list.component.html', 
  styleUrls: ['./plywood-list.component.css'], 
})

export class PlywoodListComponent implements OnInit, OnDestroy {
  plywoodList: IPlywood[] = []; 
  displayedPlywoodList: IPlywood[] = []; 
  plywoodId: string | null = null; 
  isShaking: boolean = false;
  loading: boolean = true;
  dataLoaded: boolean = false;
  private routeSubscription!: Subscription;
  currentPage = 1;
  /**Number of items to load per page */
  pageSize = 10;
  /** Total number of pages based on data length */
  totalPages = 2; 
  @ViewChild('errorDialog') errorDialog!: TemplateRef<string>;
  errorMessage: string = '';
  @Input() images: { url: string }[] = [
    { url: 'https://s3.amazonaws.com/s3hardwareinfo/image1.jpg' },
    { url: 'https://s3.amazonaws.com/s3hardwareinfo/image2.jpg' },
    { url: 'https://s3.amazonaws.com/s3hardwareinfo/image.jpg' }
  ];
  currentIndex = 0;
  autoSwipeInterval: number = 0;
  loadedPages: Set<number> = new Set();

  constructor(
    private route: ActivatedRoute,
    private router: Router,
   private plywoodService:plywoodService, 
    private cdr: ChangeDetectorRef,
    public dialog: MatDialog
  ) {}

  ngOnInit()
  {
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

  getPlywoodCategory(categoryId: number)
   {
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
        (data: IPlywoodApiResponse) => {
          this.plywoodList = data.body;
          localStorage.setItem('plywoodList', JSON.stringify(this.plywoodList));
          localStorage.setItem('categoryId', categoryId.toString());
          this.loading = false;
          this.dataLoaded = true;
          this.loadPage(1);
        },
        (error: string) => {
          console.error('Error fetching plywood services by category:', error);
          this.errorMessage = 'Error fetching plywood services by category. Please try again later.';
          this.loading = false;
          this.showErrorDialog(this.errorMessage);
        }
      );
    }
  }

  ngOnDestroy()
   {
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

  loadPage(page: number)
   {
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

  scrollHandler()
   {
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

  openWhatsAppChat(whatsappNumber: string)
   {
    const whatsappUrl = `https://wa.me/${whatsappNumber}`; 
    window.open(whatsappUrl, '_blank');
  }

  makePhoneCall(contactNumber: string)
   {
    const phoneUrl = `tel:${contactNumber}`; 
    window.location.href = phoneUrl;
  }

  showErrorDialog(errorMessage: string)
   {
    this.dialog.open(this.errorDialog, {
      data: { message: errorMessage },
    });
  }

  closeErrorDialog()
   {
    this.dialog.closeAll();
  }

  isWeekday(day: string): boolean {
    const date = new Date();
    const dayOfWeek = date.getDay();
    const daysOfWeek = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
    const today = daysOfWeek[dayOfWeek];
    return today !== 'Sunday';
  }

  onGetDirection(address: string)
   {
    this.router.navigate(['/map-view'], { queryParams: { address } });
  }

  onMouseOver() {
    this.isShaking = true;
  }

  onMouseOut() {
    this.isShaking = false;
  }

  navigateToPlywoodDetails(plywood: IPlywood)
   {
    /**Set the selected Plywood in the service */
    this.plywoodService.setSelectedPlywood(plywood); 
    /**Navigate to the Plywood details page */
    this.router.navigate(['/plywood-details']); 
   this.loading = true;
  }
 
 
}
