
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
  //   onServiceSearch() {
  //   const lowercaseQuery = this.serviceSearchQuery.toLowerCase().trim();
  //   const matchedService = this.Services.find(service => service.toLowerCase().replace(/\s+/g, '') === lowercaseQuery.replace(/\s+/g, ''));

  //   if (matchedService) {
  //     // If a matching service is found, update the placeholder and navigate
  //     this.placeholderText = `Search for ${matchedService} near me...`;
  //     this.router.navigate(['/' + matchedService.toLowerCase().replace(/\s+/g, '-')]);
  //   } else {
  //     // If no matching service is found, attempt to find closest match
  //     const closestMatch = this.findClosestMatch(lowercaseQuery);

  //     if (closestMatch) {
  //       // Update search query with closest match
  //       this.serviceSearchQuery = closestMatch;
  //       // Update the placeholder with the corrected query
  //       this.placeholderText = `Search for ${closestMatch} near me...`;
  //       // Navigate to the corrected query
  //       this.router.navigate(['/' + closestMatch.toLowerCase().replace(/\s+/g, '-')]);
  //     } else {
  //       // If no match is found, keep the original query in the placeholder
  //       this.placeholderText = `Search for ${this.serviceSearchQuery} near me...`;
  //       // Display suggestions based on the original query
  //       this.serviceAutocompleteSuggestions = this.Services.filter(service =>
  //         service.toLowerCase().includes(lowercaseQuery)
  //       );
  //       this.showServiceSuggestions = true;
  //     }
  //   }
  // }

  // findClosestMatch(query: string): string | undefined {
  //   let closestMatch: string | undefined;
  //   let closestDistance = Infinity;

  //   for (const service of this.Services) {
  //     const distance = this.calculateLevenshteinDistance(query, service.toLowerCase());
  //     if (distance < closestDistance) {
  //       closestMatch = service;
  //       closestDistance = distance;
  //     }
  //   }

  //   // Only consider the match if the distance is within a threshold
  //   if (closestDistance <= 3) {
  //     return closestMatch;
  //   } else {
  //     return undefined;
  //   }
  // }

  // calculateLevenshteinDistance(a: string, b: string): number {
  //   const distanceMatrix = Array(b.length + 1).fill(null).map(() => Array(a.length + 1).fill(null));

  //   for (let i = 0; i <= a.length; i++) {
  //     distanceMatrix[0][i] = i;
  //   }

  //   for (let j = 0; j <= b.length; j++) {
  //     distanceMatrix[j][0] = j;
  //   }

  //   for (let j = 1; j <= b.length; j++) {
  //     for (let i = 1; i <= a.length; i++) {
  //       const indicator = a[i - 1] === b[j - 1] ? 0 : 1;
  //       distanceMatrix[j][i] = Math.min(
  //         distanceMatrix[j][i - 1] + 1, // deletion
  //         distanceMatrix[j - 1][i] + 1, // insertion
  //         distanceMatrix[j - 1][i - 1] + indicator // substitution
  //       );
  //     }
  //   }

  //   return distanceMatrix[b.length][a.length];
  // }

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
