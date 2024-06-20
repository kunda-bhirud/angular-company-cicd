import { Component, HostListener } from '@angular/core';

@Component({
  selector: 'app-footer',
  templateUrl: './tapBar.component.html',
  styleUrls: ['./tapBar.component.css']
})
export class TapbarComponent {
  private scrollPos = 0;
  hideFooter = false;

  @HostListener('window:scroll', ['$event'])
  handleScroll(event: any): void {
    const currentScrollPos = window.pageYOffset;
    if (currentScrollPos > this.scrollPos) {
      document.querySelector('.footer')?.classList.add('hide');
    } else {
      document.querySelector('.footer')?.classList.remove('hide');
    }
    this.scrollPos = currentScrollPos;
  }
}
