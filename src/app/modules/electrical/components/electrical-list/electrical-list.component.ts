import { Component, Input, OnInit, OnDestroy, ViewChild, TemplateRef, ChangeDetectorRef } from '@angular/core';
import { ElectricalService } from '../../services/electrical.service'; // Update the service import
import { ActivatedRoute, Router } from '@angular/router';
import { Subscription } from 'rxjs';
import { MatDialog } from '@angular/material/dialog';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-electrical-list', // Update the selector
  standalone: true,
  imports: [CommonModule,],
    templateUrl: './electrical-list.component.html', // Update the template URL
    styleUrls: ['./electrical-list.component.css'], // Update the style URL
})
 
export class ElectricalListComponent implements OnInit, OnDestroy {
  electricalList: any[] = []; // Rename doctorsList to electricalList
  displayedElectricalList: any[] = []; // Rename displayedDoctorsList to displayedElectricalList
  electricalId: any; // Update doctorId to specializationId
  isShaking: boolean = false;
  loading: boolean = true;
  dataLoaded: boolean = false;
  private routeSubscription!: Subscription;

  currentPage = 1;
  pageSize = 10; // Number of items to load per page
  totalPages = 3; // Total number of pages based on data length

  @ViewChild('errorDialog') errorDialog!: TemplateRef<any>;
  errorMessage: string = '';

  @Input() images: { url: string }[] = [
    { url: 'https://img.freepik.com/premium-photo/electrical-image1.jpg' },
    { url: 'https://img.freepik.com/premium-photo/electrical-image2.jpg' },
    { url: 'https://img.freepik.com/premium-photo/electrical-image3.jpg' }
  ];

  currentIndex = 0;
  autoSwipeInterval: any;
  loadedPages: Set<number> = new Set();
 

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private electricalService: ElectricalService, // Update the service
    private cdr: ChangeDetectorRef,
    public dialog: MatDialog
  ) {}

  ngOnInit(): void {
    this.routeSubscription = this.route.paramMap.subscribe((params) => {
      this.electricalId = params.get('specialization_id');
      this.currentPage = 1;
      this.electricalList= [];
      this.loadedPages.clear();
      if (this.electricalId) {
        this.getElectricalCategory(parseInt(this.electricalId));
      } else {
        this. getElectricals();
      }
    });

    this.autoSwipeInterval = setInterval(() => {
      this.nextImage();
    }, 3000);

    // window.addEventListener('scroll', this.scrollHandler.bind(this));
  }
 
  getElectricals(): void {
    this.loading = true;
    const cachedData = localStorage.getItem('electricalList');
    
    if (cachedData) {
      this.electricalList = JSON.parse(cachedData);
      this.loading = false;
      this.dataLoaded = true;
      this.loadPage(1); // Adjust this to handle pagination or UI updates for electrical services
    } else {
      this.electricalService.getElectricals().subscribe(
        (data: any) => {
          this.electricalList = data;
          localStorage.setItem('electricalList', JSON.stringify(this.electricalList));
          this.loading = false;
          this.dataLoaded = true;
          this.loadPage(1); // Adjust this to handle pagination or UI updates for electrical services
        },
        (error: any) => {
          console.error('Error fetching electrical services:', error);
          this.errorMessage = 'Error fetching electrical services. Please try again later.';
          this.loading = false;
          this.showErrorDialog(this.errorMessage);
        }
      );
    }
  }
  
 getElectricalCategory(categoryId: number): void {
  this.loading = true;
  const cachedCategoryId = localStorage.getItem('categoryId');
  const cachedData = localStorage.getItem('electricalList');

  if (cachedCategoryId && cachedData && parseInt(cachedCategoryId) === categoryId) {
    this.electricalList = JSON.parse(cachedData);
    this.loading = false;
    this.dataLoaded = true;
    this.loadPage(1);
  } else {
    this.electricalService.getElectricalBySpecialization(categoryId).subscribe(
      (data: any) => {
        this.electricalList = data.body;
        localStorage.setItem('electricalList', JSON.stringify(this.electricalList));
        localStorage.setItem('categoryId', categoryId.toString());
        this.loading = false;
        this.dataLoaded = true;
        this.loadPage(1);
      },
      (error: any) => {
        console.error('Error fetching electrical services by category:', error);
        this.errorMessage = 'Error fetching electrical services by category. Please try again later.';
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
    // window.removeEventListener('scroll', this.scrollHandler.bind(this));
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
      const endIndex = Math.min(page * this.pageSize, this.electricalList.length);
      const pageData = this.electricalList.slice(startIndex, endIndex);
      
      if (page === 1) {
        this.displayedElectricalList = pageData;
      } else {
        this.displayedElectricalList = [...this.displayedElectricalList, ...pageData];
      }
  
      this.loadedPages.add(page);
    }
  }

  // scrollHandler(): void {
  //   const scrollThreshold = 100;
  //   const scrollPosition = window.pageYOffset + window.innerHeight;
  //   const documentHeight = document.documentElement.scrollHeight;
  
  //   if (scrollPosition + scrollThreshold >= documentHeight && !this.loading && this.currentPage < this.totalPages) {
  //     this.currentPage++;
  //     this.loading = true; 
  //     this.loadPage(this.currentPage);
  
  //     setTimeout(() => {
  //       this.loading = false; 
  //     }, 1000); 
  //   }
  // }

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
  
  navigateToElectricalList(specializationId: number): void {
    this.router.navigate(['/electrical-details', specializationId]);
  }

}
