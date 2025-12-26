import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class SportsService {

  private sports: any[] = [
    {
      id: 1,
      name: "Cricket",
      category: "outdoor",
      image: "assets/cricket.jpg",
      stadiums: [
        {
          id: 101,
          name: "National Cricket Stadium",
          address: "Ring Road",
          coach: "Arjun Desai",
          timing: "6:00 AM - 6:00 PM",
          fees: "₹1200/month",
          images: ["assets/cricket1.jpg", "assets/cricket.jpg", "assets/sports.png"],
          facilities: "Parking, Washroom, Drinking Water, Seating Area, Gym Access",
          trainings: "Professional Coaching, Fitness Training, Net Practice",
          description: "A premier cricket stadium offering expert coaching, high–quality turf practice nets and fitness training for all age groups.",
          email: "cricketstadium@mail.com",
          website: "https://cricketstadium.com",
          map: "https://maps.google.com",
          phone: "1234567890",
          whatsapp: "1234567890"
        }
      ]
    },

    {
      id: 2,
      name: "Football",
      category: "outdoor",
      image: "assets/football.jpg",
      stadiums: [
        {
          id: 102,
          name: "City Football Arena",
          address: "MG Road",
          coach: "Rakesh Menon",
          timing: "6:00 AM - 8:00 PM",
          fees: "₹1500/month",
          images: ["assets/football1.jpg", "assets/football.jpg"],
          facilities: "Synthetic Turf, Washroom, Parking, Drinking Water",
          trainings: "Kids Coaching, Fitness Drills, Weekend Tournaments",
          description: "Premium football arena equipped with advanced turf and professional training programs.",
          email: "footballarena@mail.com",
          website: "https://footballarena.com",
          map: "https://maps.google.com",
          phone: "9876543210",
          whatsapp: "9876543210"
        }
      ]
    },

    {
      id: 3,
      name: "Badminton",
      category: "indoor",
      image: "assets/badminton.jpg",
      stadiums: [
        {
          id: 103,
          name: "Indoor Badminton Court",
          address: "North Circle",
          coach: "Rajeev Kumar",
          timing: "3:00 PM - 9:00 PM",
          fees: "₹1100/month",
          images: ["assets/badminton.jpg", "assets/tennis.jpg"],
          facilities: "AC Court, Wooden Flooring, Parking, Washroom",
          trainings: "Smash Training, Footwork Drills, Fitness Coaching",
          description: "Indoor badminton court with professional wooden flooring and AC environment.",
          email: "badmintoncourt@mail.com",
          website: "https://badmintoncourt.com",
          map: "https://maps.google.com",
          phone: "5556667777",
          whatsapp: "5556667777"
        }
      ]
    },

    {
      id: 4,
      name: "Swimming",
      category: "indoor",
      image: "assets/swimming.jpg",
      stadiums: [
        {
          id: 104,
          name: "City Swimming Pool",
          address: "Lakeview Road",
          coach: "Meera Sharma",
          timing: "6:00 AM - 8:00 PM",
          fees: "₹1300/month",
          images: ["assets/swimming.jpg", "assets/swimming.jpg"],
          facilities: "Clean Pool, Washroom, Lockers, Parking",
          trainings: "Kids Training, Deep Swimming, Stroke Correction",
          description: "A clean and well-maintained swimming facility suitable for beginners and advanced swimmers.",
          email: "swimmingpool@mail.com",
          website: "https://swimmingpool.com",
          map: "https://maps.google.com",
          phone: "1112223333",
          whatsapp: "1112223333"
        }
      ]
    },

    {
      id: 5,
      name: "Tennis",
      category: "outdoor",
      image: "assets/tennis.jpg",
      stadiums: [
        {
          id: 105,
          name: "Grand Tennis Court",
          address: "Green Park",
          coach: "Vikram Singh",
          timing: "7:00 AM - 7:00 PM",
          fees: "₹1400/month",
          images: ["assets/Tennis.png", "assets/tennis.jpg"],
          facilities: "Clay Court, Washroom, Parking, Seating Area",
          trainings: "Backhand Training, Forehand Drills, Fitness",
          description: "Top-quality clay tennis court with expert coaching and professional training.",
          email: "tenniscourt@mail.com",
          website: "https://tenniscourt.com",
          map: "https://maps.google.com",
          phone: "2223334444",
          whatsapp: "2223334444"
        }
      ]
    },

    {
      id: 6,
      name: "Basketball",
      category: "indoor",
      image: "assets/basketball.jpg",
      stadiums: [
        {
          id: 106,
          name: "City Basketball Arena",
          address: "Sunset Boulevard",
          coach: "Anil Kapoor",
          timing: "5:00 PM - 9:00 PM",
          fees: "₹1500/month",
          images: ["assets/basketball1.jpg", "assets/basketball.jpg"],
          facilities: "Indoor Court, Washroom, Parking",
          trainings: "Dribbling, Shooting Training, Fitness Workouts",
          description: "An excellent indoor basketball arena for all age groups offering quality coaching.",
          email: "basketballarena@mail.com",
          website: "https://basketballarena.com",
          map: "https://maps.google.com",
          phone: "3334445555",
          whatsapp: "3334445555"
        }
      ]
    }
  ];

  constructor() {}

  /** Return all sports */
  getSports(): Observable<any[]> {
    return of(this.sports);
  }

  /** Return a specific sport by ID */
  getSportById(id: number): Observable<any | undefined> {
    return of(this.sports.find(s => s.id === id));
  }

  /** Return a stadium by its ID */
  getStadiumById(stadiumId: number): Observable<any | undefined> {
    let found: any;
    this.sports.forEach(s => {
      if (Array.isArray(s.stadiums)) {
        const stadium: any | undefined = s.stadiums.find((st: any) => st.id === stadiumId);
        if (stadium) found = { ...stadium, sportName: s.name, sportImage: s.image };
      }
    });
    return of(found);
  }

  /** Return ALL stadiums across all sports (for list page) */
  getAllStadiums(): Observable<any[]> {
    const all: any[] = [];

    this.sports.forEach((sport: any) => {
      if (sport.stadiums && Array.isArray(sport.stadiums)) {
        sport.stadiums.forEach((stadium: any) => {
          all.push({ ...stadium, sportName: sport.name, sportImage: sport.image });
        });
      }
    });

    return of(all);
  }

}
