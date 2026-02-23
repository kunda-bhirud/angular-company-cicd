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
    const specializationId = Number(params.get('specializationId'));

    if (!specializationId) {
      this.loading = false;
      return;
    }

    this.loading = true;

    const cached = localStorage.getItem(`SalonServices_${specializationId}`);

    if (cached) {
      this.salonservicesList = JSON.parse(cached);
     this.displayedSalonservicesList = this.salonservicesList
  .slice(0, this.pageSize)
  .map(salon => ({ ...salon, currentIndex: 0 }));
      this.loading = false;
    } else {
      this.salonService.getSalonSpecialization(specializationId).subscribe({
        next: (response) => {
          this.salonservicesList = response.body || [];
        this.displayedSalonservicesList = this.salonservicesList
  .slice(0, this.pageSize)
  .map(salon => ({ ...salon, currentIndex: 0 }));
          localStorage.setItem(`SalonServices_${specializationId}`, JSON.stringify(this.salonservicesList));
          this.loading = false;
        },
        error: () => {
          this.loading = false;
          this.showErrorDialog('Error loading salon data');
        }
      });
    }
  });

  this.startAutoScroll();
}

  ngOnDestroy(): void {
    this.clearAutoScroll();
  }



  clearAutoScroll(): void {
    if (this.autoScrollInterval) {
      clearInterval(this.autoScrollInterval);
    }
  }

 goToImage(index: number, salon: any): void {
  salon.currentIndex = index;
}
startAutoScroll(): void {
  this.autoScrollInterval = window.setInterval(() => {
    this.displayedSalonservicesList.forEach(salon => {
      this.nextImage(salon);
    });
  }, 3000);
}

 nextImage(salon: any): void {
  const images = this.getImages(salon);
  salon.currentIndex = (salon.currentIndex + 1) % images.length;
}

 prevImage(salon: any): void {
  const images = this.getImages(salon);
  salon.currentIndex =
    (salon.currentIndex - 1 + images.length) % images.length;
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
  getImages(salonservice: any): string[] {
  return [
    salonservice.image1 || 'assets/salon1.jpeg',
    salonservice.image2 || 'assets/salon-cal.avif',
    salonservice.image3 || 'assets/salon.jpeg'
  ];
}
onCarouselImgError(event: any, index: number) {
  const fallbacks = [
   'assets/salon1.jpeg',
   'assets/salon-cal.avif',
    'assets/salon.jpeg'
  ];

  event.target.src = fallbacks[index] || 'assets/fallback1.jpg';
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
onImageClick(event: Event, salon: any): void {
  event.stopPropagation();  // 🚀 prevents navigation
  this.nextImage(salon);
}

onDotClick(event: Event, index: number, salon: any): void {
  event.stopPropagation();  // 🚀 prevents navigation
  this.goToImage(index, salon);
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
   this.router.navigate(['/salon-details', salon.id]);
  }

  truncateAddress(address: string, wordLimit: number): string {
    const words = address.split(' ');
    return words.length > wordLimit ? words.slice(0, wordLimit).join(' ') + '...' : address;
  }
}
