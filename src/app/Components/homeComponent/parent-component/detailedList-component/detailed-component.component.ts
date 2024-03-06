// detailed-component.component.ts
import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { DetailsDataService } from '../detailedList-component/details-list-data.service';

@Component({
  selector: 'app-detailed-component',
  templateUrl: './detailed-component.component.html',
  styleUrls: ['./detailed-component.component.css'],
})
export class DetailedComponentComponent implements OnInit {
  type: string = '';
  id: string = '';
  detailsData: any;
heading: any;

  constructor(private route: ActivatedRoute, private detailsDataService: DetailsDataService) {}

  ngOnInit(): void {
    this.route.params.subscribe((params) => {
      this.type = params['type'];
      this.id = params['id'];
      this.loadDetailsData(); // Load dynamic data based on type and id
    });
  }

  loadDetailsData(): void {
    if (this.type === 'doctor' && this.id === '3') {
      // If it's a doctor with ID 3, treat it as an Advocate
      this.detailsData = { id: 3, name: 'Advocate', specialization: 'Legal Matters', experience: '10 years' };
    } else {
      // Load data based on type and ID
      this.detailsDataService.getData(this.type).subscribe((data) => {
        this.detailsData = data.find((item) => item.id.toString() === this.id);
      });
    }
    console.log(`${this.type} Data:`, this.detailsData);
  }
}
