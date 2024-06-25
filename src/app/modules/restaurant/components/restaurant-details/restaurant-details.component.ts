import { Component, OnInit } from '@angular/core';
import { RestaurantService } from '../../services/restaurant.service';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-restaurant-details',
  templateUrl: './restaurant-details.component.html',
  styleUrls: ['./restaurant-details.component.css']
})
export class RestaurantDetailsComponent implements OnInit {
  salon: any = {
    image: "https://hotelshauryawadalonavala.com/wp-content/uploads/2023/07/IMG_3155-1024x683.jpg",
    name: "Shouryawada Hotel",
    experience: "3 Years",
    address: "Near Bus Stand Bhusawal",
    specialities: "Chicken Mutton Non-veg"
  };
  closingDay: string = "Sunday";
  closingDayColor: string = "red";
  restaurantDetails: any[] = [];  // Initialize as an empty array
  pagedSections: any[] = [];

  dineInImageUrl: string = "https://media-cdn.tripadvisor.com/media/photo-s/16/1c/50/3c/dine-in-pics.jpg";
  indoorSeatingImageUrl: string = "https://www.mashed.com/img/gallery/fast-food-restaurants-like-mcdonalds-continue-to-ditch-indoor-seating/intro-1684196827.jpg";
  OutdoorSeatingImageUrl: string = "https://cdn.mos.cms.futurecdn.net/hiXVSG3FJup8z2RBnbKZAc.jpg";

  constructor(private route: ActivatedRoute, private restaurantService: RestaurantService) { }

  parseServices(servicesString: string): string[] {
    return JSON.parse(servicesString);
  }

  ngOnInit(): void {
    this.getRestaurantDetails(1);
  }

  getRestaurantDetails(restaurantId: number): void {
    this.restaurantService.getRestaurantDetails(1).subscribe(
      (data) => {
        this.restaurantDetails = data.body || [];
        localStorage.setItem('RestaurantDetails', JSON.stringify(this.restaurantDetails));
        console.log('Restaurant Details:', this.restaurantDetails[0]?.offered_services);
      },
      (error) => {
        console.error('Error fetching restaurant details:', error);
      }
    );
  }

  openWhatsApp(number: string) {
    window.open(`https://wa.me/${number}`, '_blank');
  }

  contact(number: string) {
    window.open(`tel:${number}`, '_blank');
  }
}
