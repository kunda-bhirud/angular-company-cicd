import { Component, OnInit } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';
import { NgZone } from '@angular/core';
import * as annyang from 'annyang';

@Component({
  selector: 'app-search',
  templateUrl: './search.component.html',
  styleUrls: ['./search.component.css']
})
export class SearchComponent implements OnInit {
  citySearchQuery: string = '';
  serviceSearchQuery: string = '';
  showCitySuggestions: boolean = false;
  showServiceSuggestions: boolean = false;
  cityAutocompleteSuggestions: string[] = [];
  serviceAutocompleteSuggestions: string[] = [];

  placeholderIndex: number = 0; // Index to track the current placeholder
  placeholderText: string = this.getPlaceholderText();

  locationClicked = false;
  currentLocation: string = '';
  apiKey: string = 'AIzaSyBSX0d2LbmK7lijBSP7LUFnVnzZz64FFg8';
  loading: boolean = false;

  annyang: any;
  isListening: boolean = false;

  Services: string[] = ['Restaurants', 'Hospitals', 'Salons', 'Hotels', 'Pharmacies', 'Grocery Stores', 'Cinemas', 'Banks', 'Gas Stations', 'Shopping Malls'];
notificationList: any;

  constructor() { }
  Services: string[] = ['Doctors', 'Restaurant', 'Beauty Spa', 'Salon'];

  constructor(private http: HttpClient, private router: Router, private zone: NgZone) { }

  ngOnInit(): void {
    setInterval(() => {
      this.placeholderText = this.getPlaceholderText();
    }, 2000);
    this.initializeVoiceRecognition();
  }

  initializeVoiceRecognition(): void {
    if (annyang) {
      this.annyang = annyang;
      const commands = {
        'doctors': () => {
          this.zone.run(() => {
            this.navigateToService('doctors');
          });
        },
        'restaurant': () => {
          this.zone.run(() => {
            this.navigateToService('restaurant');
          });
        },
        'Beauty Spa': () => {
          this.zone.run(() => {
            this.navigateToService('Beauty Spa');
          });
        },
        'Salon': () => {
          this.zone.run(() => {
            this.navigateToService('Salon');
          });
        },
      };
      this.annyang.addCommands(commands);
    } else {
      console.error('Annyang not available. Voice recognition will not work.');
    }
  }

  toggleVoiceRecognition(): void {
    if (this.isListening) {
      this.annyang.abort();
      this.isListening = false;
    } else {
      this.annyang.start();
      this.isListening = true;
    }
  }

  navigateToService(service: string): void {
    this.router.navigate(['/' + service.toLowerCase().replace(/\s+/g, '-')]);
  }

  getCurrentLocation() {
    if (navigator.geolocation) {
      this.loading = true;
      navigator.geolocation.getCurrentPosition(
        position => {
          const latitude = position.coords.latitude;
          const longitude = position.coords.longitude;
          this.getLocationFromCoordinates(latitude, longitude);
        },
        error => {
          console.error('Error getting current location:', error);
          this.loading = false;
        }
      );
    } else {
      console.error('Geolocation is not supported by this browser.');
    }
    this.locationClicked = true;
  }

  getLocationFromCoordinates(latitude: number, longitude: number) {
    const url = `https://maps.googleapis.com/maps/api/geocode/json?latlng=${latitude},${longitude}&key=${this.apiKey}&language=en`;

    this.http.get<any>(url)
      .subscribe(
        response => {
          if (response && response.results && response.results.length > 0) {
            const cityComponent = response.results[0].address_components.find((component: { types: string[] }) =>
              component.types.includes('locality')
            );
            if (cityComponent && cityComponent.long_name && cityComponent.long_name.length > 0) {
              let cityName = cityComponent.long_name;
              if (cityName.length > 8) {
                cityName = cityName.substring(0, 7) + '...';
              }
              this.currentLocation = cityName;
              console.log('Latitude:', latitude);
              console.log('Longitude:', longitude);
            } else {
              console.error('City name not found in response.');
            }
          } else {
            console.error('No results found in response.');
          }
          this.loading = false;
        },
        error => {
          console.error('Error fetching location data:', error);
          this.loading = false;
        }
      );
  }

  onServiceSearch() {
    const lowercaseQuery = this.serviceSearchQuery.toLowerCase().trim();
    const matchedService = this.Services.find(service => service.toLowerCase().replace(/\s+/g, '') === lowercaseQuery.replace(/\s+/g, ''));
    if (matchedService) {
      if (this.serviceSearchQuery.trim() !== '') {
        this.router.navigate(['/' + matchedService.toLowerCase().replace(/\s+/g, '-')]);
      }
    } else {
      this.serviceAutocompleteSuggestions = this.Services.filter(service =>
        service.toLowerCase().includes(lowercaseQuery)
      );
      this.showServiceSuggestions = true;
    }
  }

  getPlaceholderText(): string {
    if (this.Services && this.Services.length > 0) { // Check if Services is defined and not empty
      const currentIndex = this.placeholderIndex % this.Services.length;
      this.placeholderIndex++;
      return `Search for ${this.Services[currentIndex]} near me...`;
    } else {
      return 'Search for services...';
    }
  }

  selectServiceSuggestion(suggestion: string) {
    this.serviceSearchQuery = suggestion;
    this.showServiceSuggestions = false;
    this.router.navigate(['/' + suggestion.toLowerCase().replace(/\s+/g, '-')]);
  }

  onEnterKeyPressed(event: Event) {
    const keyboardEvent = event as KeyboardEvent;
    if (keyboardEvent.key === 'Enter' && this.serviceSearchQuery.trim() !== '') {
      this.router.navigate(['/' + this.serviceSearchQuery.toLowerCase().replace(/\s+/g, '-')]);
    }
  }

  selectCitySuggestion(suggestion: string) {
    this.citySearchQuery = suggestion;
    this.showCitySuggestions = false;
    console.log('Search for city:', suggestion);

    setTimeout(() => {
      this.citySearchQuery = '';
    }, 500);
  }
}