import { Component, Input, OnInit, OnDestroy, ViewChild, TemplateRef, ChangeDetectorRef } from '@angular/core';
import { HotelService } from '../../services/hotel.service';
import { ActivatedRoute, Router } from '@angular/router';
import { Subscription } from 'rxjs';
import { MatDialog } from '@angular/material/dialog';

import { UserType, ApiResponse } from '../../hotel-interface';

@Component({
  selector: 'app-hotel-list',
  templateUrl: './hotel-list.component.html',
  styleUrls: ['./hotel-list.component.css']
})

export class HotelListComponent implements OnInit, OnDestroy {
  hotelList: UserType[] = [];
  displayedHotelList: UserType[] = [];
  currentPage = 1;
  pageSize = 10;
  totalPages = 3;
  currentIndex = 0;
  loading = true;
  errorMessage = '';
  private routeSubscription!: Subscription;
  private autoScrollInterval: number | undefined;
  loadedPages: Set<number> = new Set();

  @ViewChild('errorDialog') errorDialog!: TemplateRef<string>;
  specializationId: number = 1; // Assign a default value or use route parameter


  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private hotelService: HotelService,
    private cdr: ChangeDetectorRef,
    public dialog: MatDialog
  ) {}

  ngOnInit(): void {
    this.loadHotelInfo();
    this.startAutoScroll();
  }

  // Navigate to hotel details page
  navigateToHotelDetails(hotel: UserType): void {
    this.router.navigate(['/hotel-details', hotel.id]);
  }

  // Truncate address to a specified number of words
  truncateAddress(address: string, wordLimit: number): string {
    const words = address.split(' ');
    return words.length > wordLimit ? words.slice(0, wordLimit).join(' ') + '...' : address;
  }

  loadHotelInfo(): void {
    const cachedHotel = localStorage.getItem('hotelInfo');
    if (cachedHotel) {
      this.hotelList = JSON.parse(cachedHotel);
      this.displayedHotelList = this.hotelList.slice(0, this.pageSize);
      this.loading = false;
    } else {
      this.hotelService.getHotelInfo(this.specializationId).subscribe(
        (response: ApiResponse) => {
          this.hotelList = response.body || response;
          this.displayedHotelList = this.hotelList.slice(0, this.pageSize);
          localStorage.setItem('hotelInfo', JSON.stringify(this.hotelList));
          this.loading = false;
        },
        (error) => {
          this.errorMessage = 'Error loading hotel data';
          this.loading = false;
          this.showErrorDialog(this.errorMessage);
        }
      );
    }
  }

  ngOnDestroy(): void {
    this.clearAutoScroll();
  }

  startAutoScroll(): void {
    this.autoScrollInterval = setInterval(() => {
      this.nextImage();
    }, 3000);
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
    this.currentIndex = (this.currentIndex + 1) % this.displayedHotelList.length;
  }

  loadPage(page: number): void {
    if (page <= this.totalPages && !this.loadedPages.has(page)) {
      const startIndex = (page - 1) * this.pageSize;
      const endIndex = Math.min(page * this.pageSize, this.hotelList.length);
      this.displayedHotelList = [...this.displayedHotelList, ...this.hotelList.slice(startIndex, endIndex)];
      this.loadedPages.add(page);
    }
  }

  openWhatsAppChat(whatsappNumber: string): void {
    const whatsappUrl = `https://wa.me/${whatsappNumber}`;
    window.open(whatsappUrl, '_blank');
  }

  makePhoneCall(contactNumber: string): void {
    window.location.href = `tel:${contactNumber}`;
  }

  showErrorDialog(errorMessage: string): void {
    this.dialog.open(this.errorDialog, { data: { message: errorMessage } });
  }

  closeErrorDialog(): void {
    this.dialog.closeAll();
  }

  isWeekday(day: string): boolean {
    const daysOfWeek = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
    const today = daysOfWeek[new Date().getDay()];
    return today !== day;
  }

  onGetDirection(address: string): void {
    this.router.navigate(['/map-view'], { queryParams: { address } });
  }
}
