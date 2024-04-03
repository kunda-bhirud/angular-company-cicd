import { Component, Input, OnInit, OnDestroy } from '@angular/core';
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
  private startX: number | undefined;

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

  swipeStart(event: TouchEvent | MouseEvent) {
    this.startX = this.getEventX(event);
  }

  swipeMove(event: TouchEvent | MouseEvent) {
    if (this.startX !== undefined) {
      const currentX = this.getEventX(event);
      const deltaX = currentX - this.startX;
      const sensitivity = 50; // Adjust the sensitivity according to your needs

      if (deltaX > sensitivity) {
        this.prevSlide();
        this.startX = undefined;
      } else if (deltaX < -sensitivity) {
        this.nextSlide();
        this.startX = undefined;
      }
    }
  }

  swipeEnd() {
    this.startX = undefined;
  }

  private getEventX(event: TouchEvent | MouseEvent): number {
    if (event instanceof TouchEvent) {
      return event.touches[0].clientX;
    } else if (event instanceof MouseEvent) {
      return event.clientX;
    }
    return 0;
  }

  nextSlide() {
    this.currentIndex = (this.currentIndex + 1) % this.images.length;
  }

  prevSlide() {
    this.currentIndex = this.currentIndex > 0 ? this.currentIndex - 1 : this.images.length - 1;
  }

  jumpToSlide(index: number) {
    this.currentIndex = index;
  }
}
