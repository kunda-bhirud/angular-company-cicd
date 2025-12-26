import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { SportsService } from '../../services/sports.service';

@Component({
  selector: 'app-sports-details',
  templateUrl: './sports-details.component.html',
  styleUrls: ['./sports-details.component.css']
})
export class SportsDetailsComponent implements OnInit {

  stadium: any;
  loading = true;

  constructor(
    private route: ActivatedRoute,
    private sportsService: SportsService
  ) {}

  ngOnInit(): void {
    const stadiumId = Number(this.route.snapshot.paramMap.get('id'));

    this.sportsService.getStadiumById(stadiumId).subscribe({
      next: (data) => {
        this.stadium = data;

        // Ensure images are always an array
        if (!this.stadium.images || !Array.isArray(this.stadium.images)) {
          this.stadium.images = [this.stadium.images];
        }

        // If facilities are stored as comma-separated string → convert to array
        if (typeof this.stadium.facilities === 'string') {
          this.stadium.facilities = this.parseList(this.stadium.facilities);
        }

        if (typeof this.stadium.trainings === 'string') {
          this.stadium.trainings = this.parseList(this.stadium.trainings);
        }

        this.loading = false;
      },
      error: (err) => {
        console.error('Error fetching stadium details:', err);
        this.loading = false;
      }
    });
  }

  /** Convert comma-separated string → array */
  parseList(value: string): string[] {
    return value ? value.split(',').map(item => item.trim()) : [];
  }

  /** WhatsApp Button */
  openWhatsApp(number?: string) {
    if (number) {
      window.open(`https://wa.me/${number}`, '_blank');
    }
  }

  /** Call Button */
  callPhone(number?: string) {
    if (number) {
      window.location.href = `tel:${number}`;
    }
  }

  /** Google Map Button */
  openMap(url?: string) {
    if (url) {
      window.open(url, '_blank');
    }
  }

  /** Handle extra image uploads (like wedding module) */
  onFileChange(event: any) {
    const files = event.target.files;
    if (files && files.length > 0) {
      for (const file of files) {
        const reader = new FileReader();
        reader.onload = (e: any) => {
          this.stadium.images.push(e.target.result);
        };
        reader.readAsDataURL(file);
      }
    }
  }
}
