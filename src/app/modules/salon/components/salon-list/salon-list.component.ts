import { Component, Input, OnInit, OnDestroy, ViewChild, TemplateRef, ChangeDetectorRef } from '@angular/core';
import { SalonService } from '../../services/salon.service';
import { ActivatedRoute, Router } from '@angular/router';
import { Subscription } from 'rxjs';
import { MatDialog } from '@angular/material/dialog';
import { ISalon, ISalonApiResponse } from '../../salon-interface';

@Component({
  selector: 'app-salon-list',
  templateUrl: './salon-list.component.html',
  styleUrls: ['./salon-list.component.css']
})
export class SalonListComponent implements OnInit, OnDestroy {

  salonservicesList: ISalon[] = [];
  displayedSalonservicesList: ISalon[] = [];
  loading: boolean = true;
  errorMessage: string = '';
  currentPage = 1;
  pageSize = 10;
  totalPages = 3;
  currentIndex = 0;
  autoScrollInterval: number | undefined;
  loadedPages: Set<number> = new Set();

  @ViewChild('errorDialog') errorDialog!: TemplateRef<any>;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private salonService: SalonService,
    private cdr: ChangeDetectorRef,
    public dialog: MatDialog
  ) {}

  ngOnInit(): void {
    this.route.paramMap.subscribe(params => {
      const specializationId = Number(params.get('id'));
      if (!specializationId) return;

      // Check localStorage first
      const cached = localStorage.getItem(`SalonServices_${specializationId}`);
      if (cached) {
        this.salonservicesList = JSON.parse(cached);
        this.displayedSalonservicesList = this.salonservicesList.slice(0, this.pageSize);
        this.loading = false;
      } else {
        // Fetch dynamically
        this.salonService.getSalonSpecialization(specializationId).subscribe({
          next: (response: ISalonApiResponse) => {
            this.salonservicesList = response.body || [];
            this.displayedSalonservicesList = this.salonservicesList.slice(0, this.pageSize);
            this.loading = false;

            // Cache data
            localStorage.setItem(`SalonServices_${specializationId}`, JSON.stringify(this.salonservicesList));
          },
          error: () => {
            this.errorMessage = 'Error loading salon data';
            this.loading = false;
            this.showErrorDialog(this.errorMessage);
          }
        });
      }
    });

    this.startAutoScroll();
  }

  ngOnDestroy(): void {
    this.clearAutoScroll();
  }

  startAutoScroll(): void {
    this.autoScrollInterval = setInterval(() => this.nextImage(), 3000);
  }

  clearAutoScroll(): void {
    if (this.autoScrollInterval) {
      clearInterval(this.autoScrollInterval);
    }
  }

  goToImage(index: number): void {
    this.clearAutoScroll();
    this.currentIndex = index;
    this.startAutoScroll();
  }

  nextImage(): void {
    this.currentIndex = (this.currentIndex + 1) % this.displayedSalonservicesList.length;
  }

  prevImage(): void {
    this.currentIndex = (this.currentIndex - 1 + this.displayedSalonservicesList.length) % this.displayedSalonservicesList.length;
  }

  loadPage(page: number): void {
    if (page <= this.totalPages && !this.loadedPages.has(page)) {
      const startIndex = (page - 1) * this.pageSize;
      const endIndex = Math.min(page * this.pageSize, this.salonservicesList.length);
      const pageData = this.salonservicesList.slice(startIndex, endIndex);
      this.displayedSalonservicesList = page === 1 ? pageData : [...this.displayedSalonservicesList, ...pageData];
      this.loadedPages.add(page);
    }
  }

  openWhatsAppChat(number?: number): void {
    if (number) window.open(`https://wa.me/${number}`, '_blank');
  }

  makePhoneCall(number?: number): void {
    if (number) window.open(`tel:${number}`, '_self');
  }

  showErrorDialog(message: string): void {
    if (this.errorDialog) {
      this.dialog.open(this.errorDialog, {
        data: { message }
      });
    } else {
      console.error('Error dialog template not found');
    }
  }

  closeErrorDialog(): void {
    this.dialog.closeAll();
  }

  isWeekday(day: string): boolean {
    const weekends = ['Saturday', 'Sunday'];
    return !weekends.includes(day);
  }

  onGetDirection(address: string): void {
    this.router.navigate(['/map-view'], { queryParams: { address } });
  }

  navigateToCarservicesDetails(salon: ISalon): void {
    this.salonService.setSelectedSalonServices(salon);
    this.router.navigate(['/salon-details']);
  }

  truncateAddress(address: string, wordLimit: number): string {
    const words = address.split(' ');
    return words.length > wordLimit ? words.slice(0, wordLimit).join(' ') + '...' : address;
  }
}
