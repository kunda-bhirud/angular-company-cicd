import { CommonModule } from '@angular/common';
import { SharedModule } from "../../../Shared/Components/shared/shared.module";
import { Component, OnInit, ChangeDetectorRef, TemplateRef, ViewChild } from '@angular/core';
import { Router } from '@angular/router';
import { MatDialog } from '@angular/material/dialog';
import { GymService } from '../../services/gym.service';
import { ReactiveFormsModule } from '@angular/forms';



@Component({
  selector: 'app-gym-home',
  standalone: true,
  imports: [CommonModule,
    ReactiveFormsModule, SharedModule],
  templateUrl: './gym-home.component.html',
  styleUrls: ['./gym-home.component.css']
})
export class GymHomeComponent implements OnInit {

  filterData = { searchTerm: '', category: '' };
  gymList: any;
  originalGymList: any;
  showSearchCategory: boolean = false;
  loading: boolean = true;
  @ViewChild('errorDialog') errorDialog!: TemplateRef<any>;
  errorMessage: string = '';
  constructor(
    private gymService: GymService,
    private router: Router,
    private cdr: ChangeDetectorRef,
    public dialog: MatDialog
  ) { }
  ngOnInit(): void {
    this.getGym();
  }
  getGym(): void {
    const cachedGym = localStorage.getItem('gymData');
    if (cachedGym) {
      this.gymList = JSON.parse(cachedGym);
      this.originalGymList = this.gymList;
      this.loading = false;
      this.cdr.detectChanges();
    } else {
      this.fetchGymFromServer();
    }
  }
  fetchGymFromServer(): void {
    this.loading = true;
    this.cdr.detectChanges();
    this.gymService.getGyms().subscribe(
      data => {
        if (data.body && data.body.length > 0) {
          this.gymList = data.body;
          this.originalGymList = data.body;
          localStorage.setItem('electriciansData', JSON.stringify(this.gymList));
        } else {
          this.showErrorDialog('No data found');
        }
        this.loading = false;
        this.cdr.detectChanges();
      },
      error => {
        this.showErrorDialog('Error fetching data');
      }
    );
  }
  filterGym(): void {
    if (this.filterData.searchTerm.trim() !== '') {
      this.gymList = this.originalGymList.filter((gym: { name: string }) =>
        gym.name.toLowerCase().includes(this.filterData.searchTerm.toLowerCase())
      );
      this.showSearchCategory = true;
    } else {
      this.gymList = this.originalGymList;
      this.showSearchCategory = false;
    }
    this.cdr.detectChanges();
  }
  loadGym(Specialization_id: number): void {
    this.loading = true; // Show spinner
    this.cdr.detectChanges();
    this.gymService.getGymsBySpecialization(Specialization_id).subscribe(
      data => {
        if (data.body && data.body.length > 0) {
          this.loading = false; // Hide spinner
          this.cdr.detectChanges();
          this.router.navigate(['/gym-list', Specialization_id]);
        } else {
          this.showErrorDialog('No data found');
        }
      },
      error => {
        console.error('Error fetching electrician by specialization:', error);
        this.showErrorDialog('Error fetching data');
        
      }
    );
  }
  




  onSearchServiceEntered(searchText: string) {
    // Handle the search text here
    console.log(searchText); // You can process or log the search text
  }

  showErrorDialog(message: string): void {
    this.loading = false;
    this.cdr.detectChanges();
    this.errorMessage = message;
    this.dialog.open(this.errorDialog);
  }
  closeErrorDialog(): void {
    this.dialog.closeAll();
  }
  images: string[] = [
    '../../../../../assets/Gym_stor.jpg'
  ];

}


