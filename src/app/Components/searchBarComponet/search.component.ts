import { Component, EventEmitter, HostListener, Output } from '@angular/core';

@Component({
  selector: 'app-search',
  templateUrl: './search.component.html',
  styleUrls: ['./search.component.css']
})
export class SearchComponent {
  @Output() searchQuery = new EventEmitter<string>();

  onSearch(event: any): void {
    const query = (event?.target?.value as string) || '';
    this.searchQuery.emit(query);
  }
  
  onClear(): void {
    // Emit an empty string to clear the search
    this.searchQuery.emit('');
  }

  startVoiceRecognition(): void {
    // Implement voice recognition logic here
    // You can use a third-party library or the Web Speech API
  }

  isSticky = false;

  @HostListener('window:scroll', ['$event'])
  handleScroll() {
    const scrollPosition = window.scrollY || document.documentElement.scrollTop;

    // Adjust the threshold as needed
    this.isSticky = scrollPosition > 100;
  }
  
}