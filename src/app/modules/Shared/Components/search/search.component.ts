
import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';

@Component({
  selector: 'app-search',
  templateUrl: './search.component.html',
  styleUrls: ['./search.component.css']
})
export class SearchComponent implements OnInit {
  @Input()
  doctorsList!: any[];
  @Input() filteredDoctorsList: any[] = [];
  @Input()
  filteredItems!: any[];
  constructor() { }

  ngOnInit(): void {

  }

  serviceSearchQuery: string = '';

  @Output()
  searchTextChanged: EventEmitter<string> = new EventEmitter<string>();

  onServiceSearch() {
    this.searchTextChanged.emit(this.serviceSearchQuery);
  }

}