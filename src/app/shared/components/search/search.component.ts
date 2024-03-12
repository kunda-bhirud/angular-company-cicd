import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-search',
  templateUrl: './search.component.html',
  styleUrls: ['./search.component.css']
})
export class SearchComponent  implements OnInit{
  citySearchQuery: string = '';
  serviceSearchQuery: string = '';
  showCitySuggestions: boolean = false;
  showServiceSuggestions: boolean = false;
  cityAutocompleteSuggestions: string[] = [];
  serviceAutocompleteSuggestions: string[] = [];

  Cities: string[] = ['Mumbai', 'Delhi', 'Bangalore', 'Kolkata', 'Chennai', 'Hyderabad', 'Pune', 'Ahmedabad', 'Jaipur', 'Surat', 'Lucknow', 'Kanpur', 'Nagpur', 'Patna', 'Indore', 'Thane', 'Bhopal', 'Visakhapatnam', 'Vadodara', 'Firozabad', 'Ludhiana', 'Agra', 'Nashik', 'Faridabad', 'Meerut', 'Rajkot', 'Kalyan-Dombivali', 'Vasai-Virar', 'Varanasi', 'Srinagar', 'Aurangabad', 'Dhanbad', 'Amritsar', 'Navi Mumbai', 'Allahabad', 'Ranchi', 'Howrah', 'Coimbatore', 'Jabalpur', 'Gwalior', 'Vijayawada', 'Jodhpur', 'Madurai', 'Raipur', 'Kota', 'Guwahati', 'Chandigarh', 'Solapur', 'Hubli-Dharwad', 'Bareilly', 'Moradabad', 'Mysore', 'Gurgaon', 'Aligarh', 'Jalandhar', 'Tiruchirappalli', 'Bhubaneswar', 'Salem', 'Warangal', 'Guntur', 'Bhiwandi', 'Saharanpur', 'Gorakhpur', 'Bikaner', 'Amravati', 'Noida', 'Jamshedpur', 'Bhilai', 'Cuttack', 'Firozabad', 'Kochi', 'Nellore', 'Bhavnagar', 'Dehradun', 'Durgapur', 'Asansol', 'Rourkela', 'Nanded', 'Kolhapur', 'Ajmer', 'Akola', 'Gulbarga', 'Jamnagar', 'Ujjain', 'Loni', 'Siliguri', 'Jhansi', 'Ulhasnagar', 'Jammu', 'Sangli-Miraj & Kupwad', 'Mangalore', 'Erode', 'Belgaum'];

  Services: string[] = ['Restaurants', 'Hospitals', 'Salons', 'Hotels', 'Pharmacies', 'Grocery Stores', 'Cinemas', 'Banks', 'Gas Stations', 'Shopping Malls'];
notificationList: any;

  constructor() { }

  ngOnInit(): void {
  }

  onCitySearch() {
    this.cityAutocompleteSuggestions = this.Cities.filter(city =>
      city.toLowerCase().includes(this.citySearchQuery.toLowerCase())
    );
    this.showCitySuggestions = true;
  }

  onServiceSearch() {
    this.serviceAutocompleteSuggestions = this.Services.filter(service =>
      service.toLowerCase().includes(this.serviceSearchQuery.toLowerCase())
    );
    this.showServiceSuggestions = true;
  }

  selectCitySuggestion(suggestion: string) {
    this.citySearchQuery = suggestion;
    this.showCitySuggestions = false;
    console.log('Search for city:', suggestion);

    setTimeout(() => {
      this.citySearchQuery = '';
  }, 500);
  }

  selectServiceSuggestion(suggestion: string) {
    this.serviceSearchQuery = suggestion;
    this.showServiceSuggestions = false;
    console.log('Search for service:', suggestion);

    setTimeout(() => {
      this.serviceSearchQuery = '';
  }, 500);
  }
}