import { Component, OnInit, OnDestroy, ViewChild, TemplateRef } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { Subscription } from 'rxjs';
import { MatDialog } from '@angular/material/dialog';
import { CommonModule } from '@angular/common';

import { BeautySpaService } from '../../services/beauty-spa.service';
import { IBeautySpa } from '../../beauty-spa.interface';

@Component({
  selector: 'app-beauty-spa-list',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './beauty-spa-list.component.html',
  styleUrls: ['./beauty-spa-list.component.css']
})
export class BeautySpaListComponent implements OnInit, OnDestroy {

  beautyspaList: IBeautySpa[] = [];
  displayedBeautyspaList: IBeautySpa[] = [];

  specializationId!: number;
  loading = false;
  currentPage = 1;
  pageSize = 10;
hasLoadedOnce = false;
spaImagesMap: Record<number, string[]> = {};
private carouselStarted = false;

private autoSlideInterval: any;
  carouselIndexes: Record<number, number> = {};
 private localCache: Record<number, IBeautySpa[]> = {};
  private routeSubscription!: Subscription;

  @ViewChild('errorDialog', { static: true }) errorDialog!: TemplateRef<any>;
  errorMessage = '';

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private beautySpaService: BeautySpaService,
    public dialog: MatDialog
  ) {}
  ngOnInit(): void {
    this.routeSubscription = this.route.paramMap.subscribe(params => {
      this.specializationId = Number(params.get('specializationId'));

      // 🔹 Show cached data instantly if available
      const cached = this.localCache[this.specializationId];
      if (cached) {
        this.beautyspaList = cached;
        this.displayedBeautyspaList = cached.slice(0, this.pageSize);
        this.initCarouselIndexes();
        this.loading = false; // spinner off
        return; // skip API call
      }

      // 🔹 First-time load: show spinner
      this.loading = true;
      this.beautySpaService.getBeautyspaSpecialization(this.specializationId)
        .subscribe(data => {
          this.loading = false;
          this.localCache[this.specializationId] = data; // store in cache
          this.beautyspaList = data;
          this.displayedBeautyspaList = data.slice(0, this.pageSize);
          this.initCarouselIndexes();
          this.startAutoSlide(); 
        });
    });
  }






 getBeautyspaCategory(specializationId: number) {


  this.beautySpaService.getBeautyspaSpecialization(specializationId).subscribe({
    next: (data) => {
      this.loading = false;

      if (!data || data.length === 0) {
        this.showErrorDialog('No beauty spa found for this specialization.');
        return;
      }

      this.beautyspaList = data;
      this.displayedBeautyspaList = data.slice(0, this.pageSize);
      this.initCarouselIndexes();
    },
    error: () => {
      this.loading = false;
      this.showErrorDialog('Error fetching specialization data.');
    }
  });
}


  initCarouselIndexes() {
  this.displayedBeautyspaList.forEach((spa, index) => {
    this.carouselIndexes[index] = 0;
  });
}

 
navigateToBeautyspaDetails(spa: IBeautySpa) {
  if (!spa.id) return;

  this.router.navigate(
    ['/beauty-spa-details', spa.id],
    {
      state: { spa }   // 👈 THIS is the missing part
    }
  );
}


  showErrorDialog(message: string) {
    this.errorMessage = message;
    this.dialog.open(this.errorDialog);
  }

  closeErrorDialog() {
    this.dialog.closeAll();
  }

ngOnDestroy(): void {
  if (this.routeSubscription) this.routeSubscription.unsubscribe();
  if (this.autoSlideInterval) clearInterval(this.autoSlideInterval);
}



goToImage(cardIndex: number, imageIndex: number, event: MouseEvent) {
  event.stopPropagation(); // 🔴 STOP parent click

  this.carouselIndexes[cardIndex] = imageIndex;
  this.resetAutoSlide();
}


openWhatsAppChat(whatsappNumber: string) {
  if (!whatsappNumber) return;
  window.open(`https://wa.me/${whatsappNumber}`, '_blank');
}

makePhoneCall(contactNumber: string) {
  if (!contactNumber) return;
  window.location.href = `tel:${contactNumber}`;
}

onGetDirection(address?: string) {
  if (!address) return;
  this.router.navigate(['/map-view'], { queryParams: { address } });
}

// Show 3 images always (API images OR fallback images)
getSpaImages(spa: IBeautySpa): string[] {
  const images = [
    spa.image1,
    spa.image2,
    spa.image3
  ].filter((img): img is string => !!img && img.trim() !== '');

  return images.length
    ? images
    : [
        'assets/beautyspa1.jpg',
        'assets/beautyspa2.jpg',
        'assets/beautyspa3.jpg'
      ];
}
onImageError(event: Event, index: number) {
  const img = event.target as HTMLImageElement;

  const fallbackImages = [
    'assets/beautyspa1.jpg',
    'assets/beautyspa2.jpg',
    'assets/beautyspa3.jpg'
  ];

  img.src = fallbackImages[index] ?? fallbackImages[0];
}



startAutoSlide() {
  if (this.autoSlideInterval) return;

  this.autoSlideInterval = setInterval(() => {
    this.displayedBeautyspaList.forEach((spa, i) => {
      const count = this.getSpaImages(spa).length;
      if (count > 1) {
        this.carouselIndexes[i] =
          (this.carouselIndexes[i] + 1) % count;
      }
    });
  }, 3000);
}


onImageClick(cardIndex: number, event: MouseEvent) {
  event.stopPropagation(); // 🔴 STOP parent click

  const spa = this.displayedBeautyspaList[cardIndex];
  const count = this.getSpaImages(spa).length;

  if (count > 1) {
    this.carouselIndexes[cardIndex] =
      (this.carouselIndexes[cardIndex] + 1) % count;
  }

  this.resetAutoSlide();
}

resetAutoSlide() {
  if (this.autoSlideInterval) {
    clearInterval(this.autoSlideInterval);
    this.autoSlideInterval = null;
  }
  this.startAutoSlide();
}


}

