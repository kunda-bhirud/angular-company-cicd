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
  loading = true;
  currentPage = 1;
  pageSize = 10;
hasLoadedOnce = false;

  carouselIndexes: Record<number, number> = {};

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

    // ✅ Show spinner only if data not cached
    this.loading = !this.beautySpaService['beautyspaCache'][this.specializationId];

    this.beautySpaService.getBeautyspaSpecialization(this.specializationId)
      .subscribe(data => {
        this.loading = false;
        this.beautyspaList = data;
        this.displayedBeautyspaList = data.slice(0, this.pageSize);
        this.initCarouselIndexes();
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
    this.displayedBeautyspaList.forEach(spa => {
      const id = spa.id ?? Math.floor(Math.random() * 10000);
      this.carouselIndexes[id] = 0;
    });
  }

  getSpaImages(spa: IBeautySpa): string[] {
    return [spa.image1, spa.image2, spa.image3].filter((img): img is string => !!img);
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
  }
  goToImage(spaId: number, index: number) {
  this.carouselIndexes[spaId] = index;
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

}

