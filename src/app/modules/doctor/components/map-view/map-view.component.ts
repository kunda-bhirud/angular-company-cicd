// import { Component, OnInit, ViewChild, ElementRef } from '@angular/core';
// import { ActivatedRoute } from '@angular/router';
// // import * as google from 'googlemaps';

// @Component({
//   selector: 'app-map-view',
//   templateUrl: './map-view.component.html',
//   styleUrls: ['./map-view.component.css']
// })
// export class MapViewComponent implements OnInit {
//   @ViewChild('mapElement', { static: true }) mapElement!: ElementRef;
//   address: string = '';
//   map: google.maps.Map | undefined; // Define map object

//   constructor(private route: ActivatedRoute) {}

//   ngOnInit(): void {
//     this.route.queryParams.subscribe(params => {
//       this.address = params['address'];
//       this.loadMap();
//     });
//   }

//   loadMap(): void {
//     // Check if google namespace is defined
//     if (typeof google === 'undefined') {
//       console.error('Google Maps JavaScript API not loaded.');
//       return;
//     }

//     // Create a new map instance
//     this.map = new google.maps.Map(this.mapElement.nativeElement, {
//       zoom: 14,
//       center: { lat: -34.397, lng: 150.644 } // Default center, will be updated
//     });

//     // Perform geocoding
//     const geocoder = new google.maps.Geocoder();
//     geocoder.geocode({ address: this.address }, (results: google.maps.GeocoderResult[], status: google.maps.GeocoderStatus) => {
//       if (status === 'OK' && results && results[0]) {
//         if (this.map) {
//           this.map.setCenter(results[0].geometry.location);
//           new google.maps.Marker({
//             map: this.map,
//             position: results[0].geometry.location
//           });
//         }
//       } else {
//         console.error('Geocode was not successful for the following reason: ' + status);
//       }
//     });
//   }
// }
