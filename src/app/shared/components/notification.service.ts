import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class NotificationService {
  private notificationCountSubject: BehaviorSubject<number> = new BehaviorSubject<number>(7);
  notificationCount$: Observable<number> = this.notificationCountSubject.asObservable();

  constructor() { }

  updateNotificationCount(count: number) {
    this.notificationCountSubject.next(count);
  }

  clearNotifications() {
    this.notificationCountSubject.next(0);
  }
}
