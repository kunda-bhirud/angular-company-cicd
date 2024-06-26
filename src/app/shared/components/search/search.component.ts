
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';
import { NgZone, OnInit, OnDestroy, Component } from '@angular/core';
import * as annyang from 'annyang';

@Component({
  selector: 'app-search',
  templateUrl: './search.component.html',
  styleUrls: ['./search.component.css']
})
export class SearchComponent implements OnInit, OnDestroy {
  citySearchQuery: string = '';
  serviceSearchQuery: string = '';
  showCitySuggestions: boolean = false;
  showServiceSuggestions: boolean = false;
  cityAutocompleteSuggestions: string[] = [];
  serviceAutocompleteSuggestions: string[] = [];

  placeholderIndex: number = 0;
  placeholderText: string = this.getPlaceholderText();

  locationClicked = false;
  currentLocation: string = '';
  apiKey: string = 'YOUR_GOOGLE_MAPS_API_KEY';
  loading: boolean = false;

  annyangInstance: any;
  isListening: boolean = false;

  Services: string[] = ['Restaurants', 'Doctors', 'Hospitals', 'Salons', 'Hotels', 'Pharmacies', 'Grocery Stores', 'Cinemas', 'Banks', 'Gas Stations', 'Shopping Malls'];

  constructor(private http: HttpClient, private router: Router, private zone: NgZone) { }

  ngOnInit(): void {
    setInterval(() => {
      this.placeholderText = this.getPlaceholderText();
    }, 2000);
    this.initializeVoiceRecognition();
  }

  ngOnDestroy(): void {
    this.cleanupVoiceRecognition();
  }

  initializeVoiceRecognition(): void {
    if (annyang) {
      this.annyangInstance = annyang;
      const voiceCommands = {
        'doctors': () => {
          this.zone.run(() => {
            this.updateSearchQuery('doctors');
          });
        },
        'restaurants': () => {
          this.zone.run(() => {
            this.updateSearchQuery('restaurant');
          });
        },
        'Beauty Spa': () => {
          this.zone.run(() => {
            this.updateSearchQuery('Beauty Spa');
          });
        },
        'Salon': () => {
          this.zone.run(() => {
            this.updateSearchQuery('Salon');
          });
        },
        'Hospitals': () => {
          this.zone.run(() => {
            this.updateSearchQuery('Hospital');
          });
        },
      };
      this.annyangInstance.addCommands(voiceCommands);
    } else {
      console.error('Annyang not available. Voice recognition will not work.');
    }
  }

  toggleVoiceRecognition(): void {
    if (this.annyangInstance) {
      if (this.isListening) {
        this.annyangInstance.abort();
        this.isListening = false;
      } else {
        this.annyangInstance.start();
        this.isListening = true;
      }
    } else {
      console.error('Annyang instance not available.');
    }
  }

  updateSearchQuery(query: string): void {
    this.serviceSearchQuery = query;
    this.updatePlaceholder();
    this.resetVoiceRecognition();
  }

  resetVoiceRecognition(): void {
    if (this.annyangInstance) {
      this.annyangInstance.removeCommands();
      this.initializeVoiceRecognition();
    }
  }

  cleanupVoiceRecognition(): void {
    if (this.annyangInstance) {
      this.annyangInstance.removeCommands();
    }
  }

  updatePlaceholder(): void {
    let correctedQuery = this.serviceSearchQuery.trim(); // Trim whitespace
    correctedQuery = this.correctCase(correctedQuery); // Correct case
    correctedQuery = this.correctSuffix(correctedQuery); // Correct common suffixes
    this.placeholderText = `Search for ${correctedQuery} near me...`;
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
    let correctedQuery = this.serviceSearchQuery.trim(); // Trim whitespace
    correctedQuery = this.correctCase(correctedQuery); // Correct case
    correctedQuery = this.correctSuffix(correctedQuery); // Correct common suffixes
    const matchedService = this.Services.find(service =>
      service.toLowerCase().replace(/\s+/g, '') === correctedQuery.replace(/\s+/g, '').toLowerCase()
    );

    if (matchedService) {
      this.placeholderText = `Search for ${matchedService} near me...`;
      this.router.navigate(['/' + matchedService.toLowerCase().replace(/\s+/g, '-')]);
    } else {
      this.placeholderText = `Search for ${correctedQuery} near me...`;
      this.serviceAutocompleteSuggestions = this.Services.filter(service =>
        service.toLowerCase().includes(correctedQuery.toLowerCase())
        
      );
      this.showServiceSuggestions = true;
    }
  }

  correctCase(query: string): string {
    const words = query.split(' ');
    const correctedWords = words.map(word => {
      const lowercaseWord = word.toLowerCase();
      const matchedService = this.Services.find(service =>
        service.toLowerCase().replace(/\s+/g, '') === lowercaseWord.replace(/\s+/g, '')
      );
      return matchedService ? matchedService : word;
    });
    return correctedWords.join(' ');
  }

  correctSuffix(query: string): string {
    const trimmedQuery = query.trim().toLowerCase();
    if (trimmedQuery.endsWith('s') || trimmedQuery.endsWith('and')) {
      return trimmedQuery.slice(0, -1);
    }
    return trimmedQuery;
  }

  getPlaceholderText(): string {
    if (this.Services && this.Services.length > 0) {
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
