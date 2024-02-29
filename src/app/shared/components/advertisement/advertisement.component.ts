import { Component , Input , OnInit, OnDestroy} from '@angular/core';
import { Subscription, interval } from 'rxjs';

@Component({
  selector: 'app-advertisement',
  templateUrl: './advertisement.component.html',
  styleUrls: ['./advertisement.component.css']
})
export class AdvertisementComponent implements OnInit, OnDestroy {
  @Input() images: { url: string }[] = [];
  currentIndex = 0;
  private intervalSubscription: Subscription | undefined;

  ngOnInit() {
    this.startAutoScroll();
  }

  ngOnDestroy() {
    this.stopAutoScroll();
  }

  startAutoScroll() {
    this.intervalSubscription = interval(5000).subscribe(() => {
      this.nextSlide();
    });
  }

  stopAutoScroll() {
    if (this.intervalSubscription) {
      this.intervalSubscription.unsubscribe();
    }
  }

  nextSlide() {
    this.currentIndex = (this.currentIndex + 1) % this.images.length;
  }

  prevSlide() {
    this.currentIndex = this.currentIndex > 0 ? this.currentIndex - 1 : this.images.length - 1;
  }
}

