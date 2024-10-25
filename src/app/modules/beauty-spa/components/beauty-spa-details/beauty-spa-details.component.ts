import { Component, Input, OnInit, TemplateRef, ViewChild } from '@angular/core';
import { BeautySpaService } from '../../services/beauty-spa.service';
import { ActivatedRoute } from '@angular/router';
import { CommonModule } from '@angular/common';

 @Component({
     selector: 'app-beauty-spa-details',
     standalone: true,
       imports: [CommonModule],
     templateUrl: './beauty-spa-details.component.html',
     styleUrls: ['./beauty-spa-details.component.css']
   })

   export class BeautySpaDetailsComponent implements OnInit{
onFileChange($event: Event) {
throw new Error('Method not implemented.');
}
    parlour: any[] = []
    ParlourDetails: any;
    pagedSections: any[] = []; 
    bookingFormVisible: boolean = false;
    @ViewChild('errorDialog') errorDialog!: TemplateRef<any>;
    errorMessage: string = '';
    dialog: any;
    loading: boolean = true;
    uploadedImages: string[] = []; // Array to hold the URLs of uploaded images
    successMessage: string = '';
    selectedBeautyspa: any;

    constructor(private route: ActivatedRoute, private beautyspaService: BeautySpaService) {}
    

    ngOnInit(): void {
      this.getBeautyspaDetails(1);
      this.beautyspaService.selectedBeautyspa$.subscribe((beautyspa) =>{
          this.selectedBeautyspa = beautyspa;
      });
    }
    parseServices(servicesString: string): string[] {
      return JSON.parse(servicesString);
    }

   

    getBeautyspaDetails(beautyspaId: number): void {
      this.beautyspaService.getBeautyspaDetails(beautyspaId).subscribe(
        (data) => {
          this.parlour = data.body;
          localStorage.setItem('ParlourDetails', JSON.stringify(this.parlour)); // Corrected to save parlour
          console.log('Parlour Details:', this.parlour[0]?.offered_services);
        },
        (error) => {
          console.error('Error fetching parlour details:', error);
        }
      );
    }
        
      // (Response: { body: any; }) => {
      //   if (Response && Response.body) {
      //     this.ParlourDetails = Response.body.map((item: any) => {
      //       return {
      //         ...item,
      //         offered_services: JSON.parse(item.offered_services),
      //         facilities: JSON.parse(item.facilities),
      //         skin_care_treatments: JSON.parse(item.skin_care_treatments),
      //         makeup: JSON.parse(item.makeup),
      //         hair_care: JSON.parse(item.hair_care),
      //         price_range: JSON.parse(item.price_range),
      //         gmail: JSON.parse(item.gmail),
      //         another_opening_time: JSON.parse(item.another_opening_time),
      //         another_closing_time: JSON.parse(item.another_closing_time),
      //         massage: JSON.parse(item.massage),
      //         mode_of_payment: JSON.parse(item.mode_of_payment)
      //       };
      //     });
//           localStorage.setItem('beautyspaDetails', JSON.stringify(this.ParlourDetails));
//           console.log('beautyspa Details:', this.ParlourDetails[0]?.offered_services);
//         } else {
//           console.error('No data found');
//         }
//         this.loading = false;
//       },
//       (error: any) => {
//         console.error('Error fetching trader services by category:', error);
//         this.errorMessage = 'Error fetching trader services by category. Please try again later.';
//         this.loading = false;
//         this.showErrorDialog(this.errorMessage);
//     }
//   );
// }

// showErrorDialog(errorMessage: string): void {
//   this.dialog.open(this.errorDialog, {
//     data: { message: errorMessage },
//   });
// }


// closeErrorDialog(): void {
//   this.dialog.closeAll();
// }
//  // This method handles the file input change event
//  onFileChange(event: Event): void {
//   const input = event.target as HTMLInputElement;

//   if (input.files) {
//     const files = Array.from(input.files);
//     this.uploadedImages = []; // Clear the array for new uploads

//     files.forEach(file => {
//       const reader = new FileReader();
//       reader.onload = (e: any) => {
//         this.uploadedImages.push(e.target.result); // Add the uploaded image URL to the array
//         this.successMessage = 'Photo uploaded successfully!'; // Set success message
//       };
//       reader.readAsDataURL(file); // Convert the file to base64 string
//     });
//   }
// }

beautyspa = {
  parlour_name: '',
  experience: '',
  opening_time: '',
  closing_time: '',
    closing_day: '',
     address: ''
};

@Input() images: { url: string }[] = [
  { url: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRY0N-xFW4v8QF0zJVqer0Nm8qGLSdPNUwthQ&s' },
 { url: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRY0N-xFW4v8QF0zJVqer0Nm8qGLSdPNUwthQ&s' },
  { url: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRY0N-xFW4v8QF0zJVqer0Nm8qGLSdPNUwthQ&s' }
];

currentIndex = 0;
  goToImage(index: number) {
    this.currentIndex = index;
  }
  nextImage() {
    this.currentIndex = (this.currentIndex + 1) % this.images.length;
  }
  prevImage() {
    this.currentIndex = (this.currentIndex - 1 + this.images.length) % this.images.length;
  }

}



   
// import { Component, Input, OnInit, TemplateRef, ViewChild } from '@angular/core';
// import { ActivatedRoute } from '@angular/router';
// import { BeautySpaService } from '../../services/beauty-spa.service';
// import { CommonModule } from '@angular/common';
// import { MatDialog } from '@angular/material/dialog';
// @Component({
//   selector: 'app-beauty-spa-details',
//   standalone: true,
//   imports: [CommonModule],
//   templateUrl: './beauty-spa-details.component.html',
//   styleUrls: ['./beauty-spa-details.component.css']
// })
// export class BeautySpaDetailsComponent implements OnInit {
//   ParlourDetails: any[] = [];
//   pagedSections: any[] = []; 
//   bookingFormVisible: boolean = false;
//   @ViewChild('errorDialog') errorDialog!: TemplateRef<any>;
//   errorMessage: string = '';
  
//   loading: boolean = true;
//   uploadedImages: string[] = []; 
//   successMessage: string = ''; 
//   selectedParlour: any;

//   salon: any = {
//     image: "https://s3.amazonaws.com/s3beautyspainfo/image1.jpg",
//     name: "Nayra Makeup Mantra",
//     experience: "3 Years",
//     address: "Pratap nagar Jalgaon"
//   };
//   closingDay: string = "Monday";
//   closingDayColor: string = "red";
//   parlour: any[] = []; 
 
  

//   constructor(private route: ActivatedRoute, private beautySpaService: BeautySpaService, private dialog: MatDialog) { }
//   parseServices(servicesString: string): string[] {
//     return JSON.parse(servicesString);
//   }
//   ngOnInit(): void {
//     this.getBeautyspaDetails(1); 
//     this.beautySpaService.selectedBeautyspa$.subscribe((parlour) => {
//       this.selectedParlour = parlour;
//   });
//   }

//   toggleBookingFormVisibility(): void {
//     this.bookingFormVisible = !this.bookingFormVisible;
//   }

 

 

 

//   getBeautyspaDetails(parlourId: number): void {
//     this.beautySpaService.getBeautyspaDetails(parlourId).subscribe(
//       (response: { body: any; }) => {
//         if (response && response.body) {
//           this.ParlourDetails = response.body.map((item: any) => {
            
//             return {
//               ...item,
//               offered_services: JSON.parse(item.offered_services),  
//               mode_of_payment: JSON.parse(item.mode_of_payment)      
//             };
//           });
//           localStorage.setItem('ParlourDetails', JSON.stringify(this.ParlourDetails));  
//           console.log('Parlour Details:', this.ParlourDetails[0]?.offered_services);
//         } else {
//           console.error('No data found');
//         }
//         this.loading = false;
//       },
//       (error: any) => {
//         console.error('Error fetching trader services by category:', error);
//         this.errorMessage = 'Error fetching trader services by category. Please try again later.';
//         this.loading = false;
//         this.showErrorDialog(this.errorMessage);
//       }
//     );
//   }




//   showErrorDialog(errorMessage: string): void {
//     this.dialog.open(this.errorDialog, {
//       data: { message: errorMessage },
//     });
//   }
 

//   closeErrorDialog(): void {
//     this.dialog.closeAll();
//   }
   
//    onFileChange(event: Event): void {
//     const input = event.target as HTMLInputElement;

//     if (input.files) {
//       const files = Array.from(input.files);
//       this.uploadedImages = []; 

//       files.forEach(file => {
//         const reader = new FileReader();
//         reader.onload = (e: any) => {
//           this.uploadedImages.push(e.target.result); 
//           this.successMessage = 'Photo uploaded successfully!'; 
//         };
//         reader.readAsDataURL(file); 
//       });
//     }
//   }
//   Parlour = {
//     shop_name: '',
//     experience: '',
//     opening_time: '',
//     closing_time: '',
//     closing_day: '',
//     address: ''
//   };


//   @Input() images: { url: string }[] = [
//     { url: 'https://s3.amazonaws.com/s3hardwareinfo/image1.jpg' },
//     { url: 'https://s3.amazonaws.com/s3hardwareinfo/image2.jpg' },
//     { url: 'https://s3.amazonaws.com/s3hardwareinfo/image.jpg' }
//   ];
//   currentIndex = 0;
//   goToImage(index: number) {
//     this.currentIndex = index;
//   }
//   nextImage() {
//     this.currentIndex = (this.currentIndex + 1) % this.images.length;
//   }
//   prevImage() {
//     this.currentIndex = (this.currentIndex - 1 + this.images.length) % this.images.length;
//   }
//   openWhatsApp(number: string) {
//     window.open(`https://wa.me/${number}`, '_blank');
//   }

//   contact(number: string) {
//     window.open(`tel:${number}`, '_blank');
//   }

// }

