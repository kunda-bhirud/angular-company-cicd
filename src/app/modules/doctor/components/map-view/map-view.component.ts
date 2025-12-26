import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';

declare let google: any;

@Component({
  selector: 'app-map-view',
  templateUrl: './map-view.component.html',
  styleUrls: ['./map-view.component.css']
})
export class MapViewComponent implements OnInit {
  doctorAddress: string | undefined;

  constructor(private route: ActivatedRoute) {}

  ngOnInit(): void {
    this.route.queryParams.subscribe(params => {
      this.doctorAddress = params['address'];
      this.loadMap();
    });
  }

  loadMap(): void {
    const map = new google.maps.Map(document.getElementById('map') as HTMLElement, {
      zoom: 12,
      center: { lat: -34.397, lng: 150.644 }
    });

    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(position => {
        const userLocation = {
          lat: position.coords.latitude,
          lng: position.coords.longitude
        };

        map.setCenter(userLocation);

        new google.maps.Marker({
          position: userLocation,
          map: map,
          title: 'Your Location'
        });

        const geocoder = new google.maps.Geocoder();
        geocoder.geocode({ address: this.doctorAddress }, (results: any, status: string) => {
          if (status === 'OK') {
            const doctorLocation = results[0].geometry.location;
            new google.maps.Marker({
              position: doctorLocation,
              map: map,
              title: 'Doctor Location'
            });

            const directionsService = new google.maps.DirectionsService();
            const directionsRenderer = new google.maps.DirectionsRenderer();
            directionsRenderer.setMap(map);

            directionsService.route(
              {
                origin: userLocation,
                destination: doctorLocation,
                travelMode: google.maps.TravelMode.DRIVING
              },
              (response: any, status: string) => {
                if (status === 'OK') {
                  directionsRenderer.setDirections(response);
                } else {
                  window.alert('Directions request failed due to ' + status);
                }
              }
            );
          } else {
            window.alert('Geocode was not successful for the following reason: ' + status);
          }
        });
      });
    } else {
      window.alert('Geolocation is not supported by this browser.');
    }
  }
}
