import { EventEmitter, Input, Output, NgZone, OnInit, OnDestroy, Component } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';

declare var annyang: any; // Declare annyang globally

@Component({
  selector: 'app-search',
  templateUrl: './search.component.html',
  styleUrls: ['./search.component.css']
})
export class SearchComponent implements OnInit, OnDestroy {

  // Variable declaration
  @Input() doctorsList!: any[];
  @Input() schoolList!: any[]; // New input for the school list

  @Input() filteredDoctorsList: any[] = [];
  @Input() filteredSchoolList: any[] = []; // Filtered school list
  @Input() filteredItems!: any[];

  locationClicked = false;
  currentLocation: string = '';
  apiKey: string = 'YOUR_GOOGLE_MAPS_API_KEY'; 
  loading: boolean = false;
  serviceSearchQuery: string = '';
  isListening: boolean = false;

  @Output() searchTextChanged: EventEmitter<string> = new EventEmitter<string>();

  constructor(private http: HttpClient, private ngZone: NgZone, private router: Router) {}

  // Code for working with the microphone
  ngOnInit(): void {
    if (annyang) {
      const commands = {
        '*search': (search: string) => {
          this.ngZone.run(() => {
            this.serviceSearchQuery = search;
            this.onServiceSearch();
            this.stopVoiceRecognition(); 
          });
        }
      };
      annyang.addCommands(commands);
    }
  }

  ngOnDestroy(): void {
    if (annyang) {
      annyang.abort();
    }
  }

  toggleVoiceRecognition() {
    if (annyang) {
      if (this.isListening) {
        this.stopVoiceRecognition();
      } else {
        this.startVoiceRecognition();
      }
      this.isListening = !this.isListening;
    }
  }

  startVoiceRecognition() {
    if (annyang) {
      annyang.start();
    }
  }

  stopVoiceRecognition() {
    if (annyang) {
      annyang.abort();
    }
    this.isListening = false;
  }

  // Code for searching the location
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

    this.http.get<any>(url).subscribe(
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

  // Code for filtering doctors and schools based on the search query
  onServiceSearch() {
    this.filteredDoctorsList = this.doctorsList.filter(doctor => 
      doctor.name.toLowerCase().includes(this.serviceSearchQuery.toLowerCase())
    );
    
    this.filteredSchoolList = this.schoolList.filter(school => 
      school.name.toLowerCase().includes(this.serviceSearchQuery.toLowerCase())
    );

    // Emit the search query
    this.searchTextChanged.emit(this.serviceSearchQuery);
  }
}
