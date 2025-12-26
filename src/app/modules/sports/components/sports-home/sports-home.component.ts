import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { SportsService } from '../../services/sports.service';

@Component({
  selector: 'app-sports-home',
  templateUrl: './sports-home.component.html',
  styleUrls: ['./sports-home.component.css']
})
export class SportsHomeComponent implements OnInit {

  images: string[] = ['assets/sports1-cover.jpg'];
  outdoorSports: any[] = [];
  indoorSports: any[] = [];
  loading = false;

  filterData = { searchTerm: '' };
  showSearchCategory = false;

  constructor(private sportsService: SportsService, private router: Router) {}

  ngOnInit(): void {
    this.loadSports();
  }

  loadSports() {
    this.loading = true;
    this.sportsService.getSports().subscribe({
      next: (res: any[]) => {
        this.loading = false;
        this.outdoorSports = res.filter(s => s.category === 'outdoor');
        this.indoorSports = res.filter(s => s.category === 'indoor');
      },
      error: () => {
        this.loading = false;
        this.outdoorSports = [];
        this.indoorSports = [];
      }
    });
  }

  onSearchSportEntered(searchValue: string) {
    this.filterData.searchTerm = searchValue;
    this.showSearchCategory = searchValue.trim().length > 0;

    if (!searchValue) return this.loadSports();

    const allSports = [...this.outdoorSports, ...this.indoorSports];
    const filtered = allSports.filter(s =>
      s.name.toLowerCase().includes(searchValue.toLowerCase())
    );
    this.outdoorSports = filtered.filter(f => f.category === 'outdoor');
    this.indoorSports = filtered.filter(f => f.category === 'indoor');
  }

  goToSport(sportId: number) {
    this.router.navigate(['sports-list', sportId]);
  }
}
