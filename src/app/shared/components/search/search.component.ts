
// import { HttpClient } from '@angular/common/http';
// import { Router } from '@angular/router';
// import { NgZone,OnInit,Component } from '@angular/core';
// import * as annyang from 'annyang';


// @Component({
//   selector: 'app-search',
//   templateUrl: './search.component.html',
//   styleUrls: ['./search.component.css']
// })
// export class SearchComponent implements OnInit {
//   citySearchQuery: string = '';
//   serviceSearchQuery: string = '';
//   showCitySuggestions: boolean = false;
//   showServiceSuggestions: boolean = false;
//   cityAutocompleteSuggestions: string[] = [];
//   serviceAutocompleteSuggestions: string[] = [];

//   placeholderIndex: number = 0; // Index to track the current placeholder
//   placeholderText: string = this.getPlaceholderText();

//   locationClicked = false;
//   currentLocation: string = '';
//   apiKey: string = 'AIzaSyBSX0d2LbmK7lijBSP7LUFnVnzZz64FFg8';
//   loading: boolean = false;

//   annyang: any;
//   isListening: boolean = false;

//   Services: string[] = ['Restaurants','Doctors', 'Hospitals', 'Salons', 'Hotels', 'Pharmacies', 'Grocery Stores', 'Cinemas', 'Banks', 'Gas Stations', 'Shopping Malls'];
//   notificationList: any;


//   constructor(private http: HttpClient, private router: Router, private zone: NgZone) { }
//   ngOnInit(): void {
//     setInterval(() => {
//       this.placeholderText = this.getPlaceholderText();
//     }, 2000);
//     this.initializeVoiceRecognition();
//   }

//   // initializeVoiceRecognition(): void {
//   //   if (annyang) {
//   //     this.annyang = annyang;
//   //     const commands = {
//   //       'doctors': () => {
//   //         this.zone.run(() => {
//   //           this.updateSearchQuery('doctors');
//   //         });
//   //       },
//   //       'restaurants': () => {
//   //         this.zone.run(() => {
//   //           this.updateSearchQuery('restaurant');
//   //         });
//   //       },
//   //       'Beauty Spa': () => {
//   //         this.zone.run(() => {
//   //           this.updateSearchQuery('Beauty Spa');
//   //           // this.navigateToService('Beauty Spa');
//   //         });
//   //       },
//   //       'Salon': () => {
//   //         this.zone.run(() => {
//   //           this.updateSearchQuery('Salon');
//   //         });
//   //       },
//   //       'Hospitals': () => {
//   //         this.zone.run(() => {
//   //           this.updateSearchQuery('Hospital');
//   //         });
//   //       },
//   //     };
//   //     this.annyang.addCommands(commands);
//   //   } else {
//   //     console.error('Annyang not available. Voice recognition will not work.');
//   //   }
//   // }

//   initializeVoiceRecognition(): void {
//   if (annyang) {
//     this.annyang = annyang;
//     const commands = {
//       'doctors': () => {
//         this.zone.run(() => {
//           this.updateSearchQuery('doctors');
//         });
//       },
//       'restaurants': () => {
//         this.zone.run(() => {
//           this.updateSearchQuery('restaurant');
//         });
//       },
//       'Beauty Spa': () => {
//         this.zone.run(() => {
//           this.updateSearchQuery('Beauty Spa');
//         });
//       },
//       'Salon': () => {
//         this.zone.run(() => {
//           this.updateSearchQuery('Salon');
//         });
//       },
//       'Hospitals': () => {
//         this.zone.run(() => {
//           this.updateSearchQuery('Hospital');
//         });
//       },
//     };
//     // Add commands only if annyang is not listening
//     if (!this.isListening) {
//       this.annyang.addCommands(commands);
//     }
//   } else {
//     console.error('Annyang not available. Voice recognition will not work.');
//   }
// }


//   updateSearchQuery(query: string): void {
//     this.serviceSearchQuery = query;
//     this.updatePlaceholder();
//   }

//   updatePlaceholder(): void {
//     this.placeholderText = `Search for ${this.serviceSearchQuery} near me...`;
//   }


//   toggleVoiceRecognition(): void {
//     if (this.isListening) {
//       this.annyang.abort();
//       this.isListening = false;
//     } else {
//       this.annyang.start();
//       this.isListening = true;
//     }
//   }

//   navigateToService(service: string): void {
//     this.router.navigate(['/' + service.toLowerCase().replace(/\s+/g, '-')]);
//   }

//   getCurrentLocation() {
//     if (navigator.geolocation) {
//       this.loading = true;
//       navigator.geolocation.getCurrentPosition(
//         position => {
//           const latitude = position.coords.latitude;
//           const longitude = position.coords.longitude;
//           this.getLocationFromCoordinates(latitude, longitude);
//         },
//         error => {
//           console.error('Error getting current location:', error);
//           this.loading = false;
//         }
//       );
//     } else {
//       console.error('Geolocation is not supported by this browser.');
//     }
//     this.locationClicked = true;
//   }

//   getLocationFromCoordinates(latitude: number, longitude: number) {
//     const url = `https://maps.googleapis.com/maps/api/geocode/json?latlng=${latitude},${longitude}&key=${this.apiKey}&language=en`;

//     this.http.get<any>(url)
//       .subscribe(
//         response => {
//           if (response && response.results && response.results.length > 0) {
//             const cityComponent = response.results[0].address_components.find((component: { types: string[] }) =>
//               component.types.includes('locality')
//             );
//             if (cityComponent && cityComponent.long_name && cityComponent.long_name.length > 0) {
//               let cityName = cityComponent.long_name;
//               if (cityName.length > 8) {
//                 cityName = cityName.substring(0, 7) + '...';
//               }
//               this.currentLocation = cityName;
//               console.log('Latitude:', latitude);
//               console.log('Longitude:', longitude);
//             } else {
//               console.error('City name not found in response.');
//             }
//           } else {
//             console.error('No results found in response.');
//           }
//           this.loading = false;
//         },
//         error => {
//           console.error('Error fetching location data:', error);
//           this.loading = false;
//         }
//       );
//   }

//   onServiceSearch() {
//     const lowercaseQuery = this.serviceSearchQuery.toLowerCase().trim();
//     const matchedService = this.Services.find(service => service.toLowerCase().replace(/\s+/g, '') === lowercaseQuery.replace(/\s+/g, ''));
//     if (matchedService) {
//       // If a matching service is found, update the placeholder and navigate
//       this.placeholderText = `Search for ${matchedService} near me...`;
//       if (this.serviceSearchQuery.trim() !== '') {
//         this.router.navigate(['/' + matchedService.toLowerCase().replace(/\s+/g, '-')]);
//       }
//     } else {
//       // If no matching service is found, update the placeholder with the search query
//       this.placeholderText = `Search for ${this.serviceSearchQuery} near me...`;
//       this.serviceAutocompleteSuggestions = this.Services.filter(service =>
//         service.toLowerCase().includes(lowercaseQuery)
//       );
//       this.showServiceSuggestions = true;
//     }
//   }
//   stopVoiceRecognition(): void {
//     if (this.isListening) {
//       this.annyang.abort();
//       this.isListening = false;
//     }
//   }
//   getPlaceholderText(): string {
//     if (this.Services && this.Services.length > 0) { // Check if Services is defined and not empty
//       const currentIndex = this.placeholderIndex % this.Services.length;
//       this.placeholderIndex++;
//       return `Search for ${this.Services[currentIndex]} near me...`;
//     } else {
//       return 'Search for services...';
//     }
//   }

//   selectServiceSuggestion(suggestion: string) {
//     this.serviceSearchQuery = suggestion;
//     this.showServiceSuggestions = false;
//     this.router.navigate(['/' + suggestion.toLowerCase().replace(/\s+/g, '-')]);
//   }

//   onEnterKeyPressed(event: Event) {
//     const keyboardEvent = event as KeyboardEvent;
//     if (keyboardEvent.key === 'Enter' && this.serviceSearchQuery.trim() !== '') {
//       this.router.navigate(['/' + this.serviceSearchQuery.toLowerCase().replace(/\s+/g, '-')]);
//     }
//   }

//   selectCitySuggestion(suggestion: string) {
//     this.citySearchQuery = suggestion;
//     this.showCitySuggestions = false;
//     console.log('Search for city:', suggestion);

//     setTimeout(() => {
//       this.citySearchQuery = '';
//     }, 500);
//   }
// }




import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';
import { NgZone, OnInit, Component } from '@angular/core';
import { didYouMean } from 'didyoumean'; // Importing didyoumean library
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

  Services: string[] = ['Restaurants','Doctors', 'Hospitals', 'Salons', 'Hotels', 'Pharmacies', 'Grocery Stores', 'Cinemas', 'Banks', 'Gas Stations', 'Shopping Malls'];
  notificationList: any;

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
      // Add commands only if annyang is not listening
      if (!this.isListening) {
        this.annyang.addCommands(commands);
      }
    } else {
      console.error('Annyang not available. Voice recognition will not work.');
    }
  }

  updateSearchQuery(query: string): void {
    this.serviceSearchQuery = query;
    this.updatePlaceholder();
  }

  updatePlaceholder(): void {
    this.placeholderText = `Search for ${this.serviceSearchQuery} near me...`;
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
    let correctedQuery = this.serviceSearchQuery;
    
    // Check if the query matches any service
    const matchedService = this.Services.find(service => service.toLowerCase().replace(/\s+/g, '') === this.serviceSearchQuery.toLowerCase().replace(/\s+/g, ''));
    if (!matchedService) {
      // If no exact match, try to find a suggestion
      const suggestion = didYouMean(this.serviceSearchQuery, this.Services);
      if (suggestion) {
        correctedQuery = suggestion;
      }
    }

    this.placeholderText = `Search for ${correctedQuery} near me...`;

    // Use correctedQuery for further processing
    const lowercaseQuery = correctedQuery.toLowerCase().trim();
    const matchedService = this.Services.find(service => service.toLowerCase().replace(/\s+/g, '') === lowercaseQuery.replace(/\s+/g, ''));
    if (matchedService) {
      // If a matching service is found, update the placeholder and navigate
      this.placeholderText = `Search for ${matchedService} near me...`;
      if (correctedQuery.trim() !== '') {
        this.router.navigate(['/' + matchedService.toLowerCase().replace(/\s+/g, '-')]);
      }
    } else {
      // If no matching service is found, update the placeholder with the search query
      this.placeholderText = `Search for ${correctedQuery} near me...`;
      this.serviceAutocompleteSuggestions = this.Services.filter(service =>
        service.toLowerCase().includes(lowercaseQuery)
      );
      this.showServiceSuggestions = true;
    }
  }

  stopVoiceRecognition(): void {
    if (this.isListening) {
      this.annyang.abort();
      this.isListening = false;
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
