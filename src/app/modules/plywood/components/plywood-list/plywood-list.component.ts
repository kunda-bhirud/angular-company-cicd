import { Component, Input, OnInit, OnDestroy, ViewChild, TemplateRef, ChangeDetectorRef } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { Subscription } from 'rxjs';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { CommonModule } from '@angular/common';

import { plywoodService } from '../../services/plywood.service';
import { IPlywood, IPlywoodApiResponse } from '../../plywood-interface';

@Component({
  selector: 'app-plywood-list', 
  standalone: true,
  imports: [CommonModule,MatDialogModule],
  templateUrl: './plywood-list.component.html', 
  styleUrls: ['./plywood-list.component.css'], 
})

export class PlywoodListComponent implements OnInit, OnDestroy {
  plywoodList: IPlywood[] = []; 
  displayedPlywoodList: IPlywood[] = []; 
  plywoodId: string | null = null; 
  isShaking = false;
  loading = true;
  dataLoaded = false;
  private routeSubscription!: Subscription;
  currentPage = 1;
  /**Number of items to load per page */
  pageSize = 10;
  /** Total number of pages based on data length */
  totalPages = 2; 
 @ViewChild('errorDialog', { static: false }) errorDialog!: TemplateRef<any>;
  errorMessage = '';
  @Input() images: { url: string }[] = [
    { url: 'https://s3.amazonaws.com/s3hardwareinfo/image1.jpg' },
    { url: 'https://s3.amazonaws.com/s3hardwareinfo/image2.jpg' },
    { url: 'https://s3.amazonaws.com/s3hardwareinfo/image.jpg' }
  ];
  currentIndex = 0;
  autoSwipeInterval = 0;
  loadedPages = new Set<number>();

  constructor(
    private route: ActivatedRoute,
    private router: Router,
   private plywoodService:plywoodService, 
    private cdr: ChangeDetectorRef,
    public dialog: MatDialog
  ) {}
fallbackImages = [
  'assets/plywood1.jpg',
  'assets/plywood2.jpg',
  'assets/plywood3.jpg'
];

onImageError(event: any, index: number) {
  event.target.src = this.fallbackImages[index];
}
 ngOnInit() {
  this.routeSubscription = this.route.paramMap.subscribe(params => {
    const id = params.get('specialization_id');

    if (id) {
      this.plywoodId = id;
      this.currentPage = 1;
      this.plywoodList = [];
      this.displayedPlywoodList = [];
      this.loadedPages.clear();

      this.getPlywoodCategory(Number(id));
    }
  });

  this.autoSwipeInterval = setInterval(() => {
    this.nextImage();
  }, 3000);
}

getPlywoodCategory(categoryId: number) {
  this.loading = true;

  this.plywoodService.getPlywoodBySpecialization(categoryId).subscribe({
    next: (data: any) => {

      let responseBody = data.body;

      // Handle AWS Lambda string body
      if (typeof responseBody === 'string') {
        responseBody = JSON.parse(responseBody);
      }

      if (responseBody && responseBody.length > 0) {

        this.plywoodList = responseBody;
        this.totalPages = Math.ceil(this.plywoodList.length / this.pageSize);
        this.loadPage(1);

      } else {
        this.showErrorDialog('No plywood services found.');
      }

      this.loading = false;
    },

    error: (error) => {
      console.error('API Error:', error);
      this.loading = false;
      this.showErrorDialog('Server error. Please try again later.');
    }
  });
}

 ngOnDestroy() {

  if (this.autoSwipeInterval) {
    clearInterval(this.autoSwipeInterval);
  }

  if (this.routeSubscription) {
    this.routeSubscription.unsubscribe();
  }
}

  goToImage(index: number) {
    this.currentIndex = index;
  }

 nextImage() {
  this.currentIndex = (this.currentIndex + 1) % 3;
}

prevImage() {
  this.currentIndex = (this.currentIndex - 1 + 3) % 3;
}

loadPage(page: number) {

  if (page > this.totalPages || this.loadedPages.has(page)) return;

  const startIndex = (page - 1) * this.pageSize;
  const endIndex = startIndex + this.pageSize;

  const pageData = this.plywoodList.slice(startIndex, endIndex);

  if (page === 1) {
    this.displayedPlywoodList = pageData;
  } else {
    this.displayedPlywoodList = [...this.displayedPlywoodList, ...pageData];
  }

  this.loadedPages.add(page);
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

showErrorDialog(message: string) {
  this.errorMessage = message;

  if (this.errorDialog) {
    this.dialog.open(this.errorDialog);
  }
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
navigateToPlywoodDetails(plywood: IPlywood) {

  this.plywoodService.setSelectedPlywood(plywood);

  this.router.navigate(['/plywood-details', plywood.id], {
    state: { plywood }
  });
}
 
 
}
