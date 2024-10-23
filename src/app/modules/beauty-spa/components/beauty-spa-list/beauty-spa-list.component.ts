// import { Component, Input, OnInit, OnDestroy, ViewChild, TemplateRef, ChangeDetectorRef } from '@angular/core';
// import { BeautySpaService } from '../../services/beauty-spa.service';
// import { ActivatedRoute, Router } from '@angular/router';
// import { Subscription } from 'rxjs';
// import { MatDialog } from '@angular/material/dialog';
// import { CommonModule } from '@angular/common';

// @Component({
//   selector: 'app-beauty-spa-list',
//   standalone: true,
//   imports: [CommonModule],
//   templateUrl: './beauty-spa-list.component.html',
//   styleUrls: ['./beauty-spa-list.component.css']
// })
// export class BeautySpaListComponent implements OnInit, OnDestroy {
  
//   beautySpaList: any[] = [];
//   displayedbeautySpaList: any[] = [];
//   beautySpaId: any;
//   isShaking: boolean = false;
//   loading: boolean = true;
//   dataLoaded: boolean = false;
//   private routeSubscription!: Subscription;
//   currentPage = 1;
//   pageSize = 10; // Number of items to load per page
//   totalPages = 2; // Total number of pages based on data length
//   @ViewChild('errorDialog') errorDialog!: TemplateRef<any>;
//   errorMessage: string = '';

//  @Input() images: { url: string }[] = [
//     { url: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRY0N-xFW4v8QF0zJVqer0Nm8qGLSdPNUwthQ&s' },
//     { url: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRY0N-xFW4v8QF0zJVqer0Nm8qGLSdPNUwthQ&s' },
//     { url: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRY0N-xFW4v8QF0zJVqer0Nm8qGLSdPNUwthQ&s' }
//   ];
//   currentIndex = 0;
//   autoSwipeInterval: any;
//   loadedPages: Set<number> = new Set();
// parlour: any;
  
//  constructor(
//   private route: ActivatedRoute, 
//   private router: Router,
//     private beautySpaService: BeautySpaService,
//     private cdr: ChangeDetectorRef,
//     public dialog: MatDialog
//   ) { }

//     ngOnInit(): void {
//       this.routeSubscription = this.route.paramMap.subscribe((params) => {
//         this.beautySpaId = params.get('specializationId');
//         this.currentPage = 1;
//       this.beautySpaList= [];
//       this.loadedPages.clear();
//         if (this.beautySpaId) {
//           this.getBeautySpaCategory(parseInt(this.beautySpaId));
//         }
//        }) ;
  
//       this.autoSwipeInterval = setInterval(() => {
//         this.nextImage();
//       }, 3000);
//     }
  
//     getBeautySpaCategory(categoryId: number): void {
//       this.loading = true;
//       const cachedCategoryId = localStorage.getItem('categoryId');
//       const cachedData = localStorage.getItem('beautySpaList');
//       if (cachedCategoryId && cachedData && parseInt(cachedCategoryId) === categoryId) {
//         console.log('Using cached data:', cachedData);
//         this.beautySpaList = JSON.parse(cachedData);
//         this.loading = false;
//         this.dataLoaded = true;
//         this.loadPage(1);
//       } else {
//         this.beautySpaService.getBeautySpaData(categoryId).subscribe(
//           (data: any) => {
//             this.beautySpaList = data.parlour;
//             console.log('paint Data:', this.displayedbeautySpaList); // Check if data is correct
//             // Log the response to see what is being returned
  
//             console.log('Fetched data from API:', data);



//           if (data && data.body && data.body.length > 0) {
//             this.beautySpaList = data.body;
//             localStorage.setItem('beautySpaList', JSON.stringify(this.beautySpaList));
//             localStorage.setItem('categoryId', categoryId.toString());
//             this.loading = false;
//             this.dataLoaded = true;
//             this.loadPage(1);
//           } else {
          
            
//             this.errorMessage = 'Error fetching beautyspa. Please try again later.';
//             this.loading = false;
//             this.showErrorDialog(this.errorMessage);
//           }
        
//       },

//       (error: any) => {
//         console.error('Error fetching electrical services by category:', error);
//         this.errorMessage = 'Error fetching electrical services by category. Please try again later.';
//         this.loading = false;
//         this.showErrorDialog(this.errorMessage);
//       }
//     );
//   }

// }
// ngOnDestroy(): void {
//   if (this.autoSwipeInterval) {
//     clearInterval(this.autoSwipeInterval);
//   }
//   if (this.routeSubscription) {
//     this.routeSubscription.unsubscribe();
//   }
//   window.removeEventListener('scroll', this.scrollHandler.bind(this));
// }

// goToImage(index: number) {
//   this.currentIndex = index;
// }

// nextImage() {
//   this.currentIndex = (this.currentIndex + 1) % this.images.length;
// }

// prevImage() {
//   this.currentIndex = (this.currentIndex - 1 + this.images.length) % this.images.length;
// }

// loadPage(page: number): void {
//   if (page <= this.totalPages && !this.loadedPages.has(page)) {
//     const startIndex = (page - 1) * this.pageSize;
//     const endIndex = Math.min(page * this.pageSize, this.beautySpaList.length);
//     const pageData = this.beautySpaList.slice(startIndex, endIndex);
    
//     if (page === 1) {
//       this.displayedbeautySpaList = pageData;
//     } else {
//       this.displayedbeautySpaList = [...this.displayedbeautySpaList, ...pageData];
//     }

//     this.loadedPages.add(page);
//   }
// }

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

// openWhatsAppChat(whatsappNumber: string): void {
//   const whatsappUrl = `https://wa.me/${whatsappNumber}`; // Update the URL
//   window.open(whatsappUrl, '_blank');
// }

// makePhoneCall(contactNumber: string): void {
//   const phoneUrl = `tel:${contactNumber}`; // Update the URL
//   window.location.href = phoneUrl;
// }

// showErrorDialog(errorMessage: string): void {
//   this.dialog.open(this.errorDialog, {
//     data: { message: errorMessage },
//   });
// }

// closeErrorDialog(): void {
//   this.dialog.closeAll();
// }

// isWeekday(day: string): boolean {
//   const date = new Date();
//   const dayOfWeek = date.getDay();
//   const daysOfWeek = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
//   const today = daysOfWeek[dayOfWeek];
//   return today !== 'Sunday';
// }

// onGetDirection(address: string): void {
//   this.router.navigate(['/map-view'], { queryParams: { address } });
// }

// onMouseOver() {
//   this.isShaking = true;
// }

// onMouseOut() {
//   this.isShaking = false;
// }

// navigateToBeautyspaDetails(parlour: any): void {
//   this.beautySpaService.setSelectedBeautyspa(parlour);
//   this.router.navigate(['/beauty-spa-details']);
//   this.loading = true;
// }

// }

import { Component, Input, OnInit, OnDestroy, ViewChild, TemplateRef, ChangeDetectorRef } from '@angular/core';
import { BeautySpaService } from '../../services/beauty-spa.service';
import { ActivatedRoute, Router } from '@angular/router';
import { Subscription } from 'rxjs';
import { MatDialog } from '@angular/material/dialog';
import { CommonModule } from '@angular/common';

@Component({
     selector: 'app-beauty-spa-list',
    standalone: true,
    imports: [CommonModule],
     templateUrl: './beauty-spa-list.component.html',
    styleUrls: ['./beauty-spa-list.component.css']
  })

    export class BeautySpaListComponent implements OnInit, OnDestroy {
      beautyspaList: any[] = [];
      displayedBeautyspaList: any[] = [];
      beautyspaId: any;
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
           { url: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRY0N-xFW4v8QF0zJVqer0Nm8qGLSdPNUwthQ&s' },
          { url: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRY0N-xFW4v8QF0zJVqer0Nm8qGLSdPNUwthQ&s' },
           { url: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRY0N-xFW4v8QF0zJVqer0Nm8qGLSdPNUwthQ&s' }
         ];

         currentIndex = 0;
         autoSwipeInterval: any;
         loadedPages: Set<number> = new Set();
parlour_name: any;

         constructor(
          private route: ActivatedRoute,
          private router: Router,
          private beautyspaService: BeautySpaService,
          private cdr: ChangeDetectorRef,
          public dialog: MatDialog
         ){}

         ngOnInit(): void {
             this.routeSubscription = this.route.paramMap.subscribe((params) => {
              this.beautyspaId = params.get('specializationId');
              this.currentPage = 1;
              this.beautyspaList= [];
              this.loadedPages.clear();
              if(this.beautyspaId) {
                this.getBeautyspaCategory(parseInt(this.beautyspaId));
              }
            });
            this.autoSwipeInterval = setInterval(() => {
              this.nextImage();
            }, 3000);

              }

              getBeautyspaCategory(categoryId: number): void{
                this.loading = true;
                const cachedCategoryId = localStorage.getItem('categoryId');
                const cachedData = localStorage.getItem(' beautyspaList');
                if (cachedCategoryId && cachedData && parseInt(cachedCategoryId) === categoryId) {
                  console.log('Using cached data:', cachedData);
                  this.beautyspaList = JSON.parse(cachedData);
                  this.loading = false;
                  this.dataLoaded = true;
                  this.loadPage(1);

                }else {
                  this.beautyspaService.getBeautyspaSpecialization(categoryId).subscribe(
                    (data: any) => {
                      this.displayedBeautyspaList = data.parlour;

                      console.log('beautyspa Data:', this.displayedBeautyspaList);
                      console.log('Fetched data from API:', data);

                      if (data && data.body && data.body.length > 0) {
                        this.beautyspaList = data.body;
                        localStorage.setItem('beautyspaList', JSON.stringify(this.beautyspaList));
                        localStorage.setItem('categoryId', categoryId.toString());
            this.loading = false;
            this.dataLoaded = true;
            this.loadPage(1);
                      }else {
                        this.errorMessage = 'No traders found for the selected category.';
            this.loading = false;
            this.showErrorDialog(this.errorMessage);
                      }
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
      const endIndex = Math.min(page * this.pageSize, this.beautyspaList.length);
      const pageData = this.beautyspaList.slice(startIndex, endIndex);
      
      if (page === 1) {
        this.displayedBeautyspaList = pageData;
      } else {
        this.displayedBeautyspaList = [...this.displayedBeautyspaList, ...pageData];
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

  navigateToBeautyspaDetails(parlour: any): void {
    this.beautyspaService.setSelectedBeautyspa(parlour);
    this.router.navigate(['/beauty-spa-details']);
    this.loading = true;
  }
  



             }
         

    
  
   
  
 