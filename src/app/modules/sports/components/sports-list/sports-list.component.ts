import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { SportsService } from '../../services/sports.service';

@Component({
  selector: 'app-sports-list',
  templateUrl: './sports-list.component.html',
  styleUrls: ['./sports-list.component.css']
})
export class SportsListComponent implements OnInit {

  stadiums: any[] = [];
  loading = false;
  currentIndex = 0;

  constructor(private sportsService: SportsService, private router: Router) { }

  ngOnInit(): void {
    this.loading = true;
    this.sportsService.getAllStadiums().subscribe(data => {
      this.stadiums = data;
      this.loading = false;
    });
  }

  openDetails(stadiumId: number) {
    // Navigate to the details page
    this.router.navigate(['/sports/sports-details', stadiumId]);
  }

  goToImage(index: number) {
    this.currentIndex = index;
  }

  openWhatsApp(number: string) {
    if (number) window.open('https://wa.me/' + number, '_blank');
  }

  callPhone(number: string) {
    if (number) window.location.href = 'tel:' + number;
  }

  openMap(url: string) {
    if (url) window.open(url, '_blank');
  }
}
