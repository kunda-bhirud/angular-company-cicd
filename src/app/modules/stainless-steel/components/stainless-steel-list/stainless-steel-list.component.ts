import { Component, Input, OnInit, OnDestroy, ViewChild, TemplateRef, ChangeDetectorRef } from '@angular/core';
import { StainlessSteelService } from '../../services/stainless-steel.service';
import { ActivatedRoute, Router } from '@angular/router';
import { Subscription } from 'rxjs';
import { MatDialog } from '@angular/material/dialog';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { BehaviorSubject } from 'rxjs';
@Component({
  selector: 'app-stainless-steel-list',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './stainless-steel-list.component.html',
  styleUrls: ['./stainless-steel-list.component.css'],
})

export class StainlessSteelListComponent implements OnInit, OnDestroy {
  stainlessSteelList: any[] = [];
  displayedStainlessSteelList: any[] = [];
  stainlessSteelId: any;
  isShaking: boolean = false;
  loading: boolean = true;
  dataLoaded: boolean = false;
  private routeSubscription!: Subscription;
  currentPage = 1;
  pageSize = 10;
  totalPages = 2;
  @ViewChild('errorDialog') errorDialog!: TemplateRef<any>;
  errorMessage: string = '';
  @Input() images: { url: string }[] = [
    { url: 'https://s3.amazonaws.com/s3hardwareinfo/steel1.jpg' },
    { url: 'https://s3.amazonaws.com/s3hardwareinfo/steel2.jpg' },
    { url: 'https://s3.amazonaws.com/s3hardwareinfo/steel3.jpg' }
  ];
  currentIndex = 0;
  autoSwipeInterval: any;
  loadedPages: Set<number> = new Set();
  steel: any;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private stainlessSteelService: StainlessSteelService,
    private cdr: ChangeDetectorRef,
    public dialog: MatDialog
  ) {}

  ngOnInit(): void {
    this.routeSubscription = this.route.paramMap.subscribe((params) => {
      this.stainlessSteelId = params.get('specialization_id');
      this.currentPage = 1;
      this.stainlessSteelList = [];
      this.loadedPages.clear();
      if (this.stainlessSteelId) {
        this.getStainlessSteelCategory(parseInt(this.stainlessSteelId));
      }
    });
    this.autoSwipeInterval = setInterval(() => {
      this.nextImage();
    }, 3000);
  }

  getStainlessSteelCategory(categoryId: number): void {
    this.loading = true;
    const cachedCategoryId = localStorage.getItem('categoryId');
    const cachedData = localStorage.getItem('stainlessSteelList');
    if (cachedCategoryId && cachedData && parseInt(cachedCategoryId) === categoryId) {
      this.stainlessSteelList = JSON.parse(cachedData);
      this.loading = false;
      this.dataLoaded = true;
      this.loadPage(1);
    } else {
      this.stainlessSteelService.getStainlessSteelBySpecialization(categoryId).subscribe(
        (data: any) => {
          this.stainlessSteelList = data.body;
          localStorage.setItem('stainlessSteelList', JSON.stringify(this.stainlessSteelList));
          localStorage.setItem('categoryId', categoryId.toString());
          this.loading = false;
          this.dataLoaded = true;
          this.loadPage(1);
        },
        (error: any) => {
          console.error('Error fetching stainless steel services by category:', error);
          this.errorMessage = 'Error fetching stainless steel services by category. Please try again later.';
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
      const endIndex = Math.min(page * this.pageSize, this.stainlessSteelList.length);
      const pageData = this.stainlessSteelList.slice(startIndex, endIndex);

      if (page === 1) {
        this.displayedStainlessSteelList = pageData;
      } else {
        this.displayedStainlessSteelList = [...this.displayedStainlessSteelList, ...pageData];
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
    const whatsappUrl = `https://wa.me/${whatsappNumber}`;
    window.open(whatsappUrl, '_blank');
  }

  makePhoneCall(contactNumber: string): void {
    const phoneUrl = `tel:${contactNumber}`;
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

  navigateToStainlessSteelDetails(stainlessSteel: any): void {
    this.stainlessSteelService.setSelectedStainlessSteel(stainlessSteel); // Set the selected trader in the service
    this.router.navigate(['/stainless-steel-details']); // Navigate to the trader details page
  }
  
}
