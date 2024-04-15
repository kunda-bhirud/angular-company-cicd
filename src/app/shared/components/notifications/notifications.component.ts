import { Component } from '@angular/core';

@Component({
  selector: 'app-notifications',
  templateUrl: './notifications.component.html',
  styleUrls: ['./notifications.component.css']
})
export class NotificationsComponent {
  notificationList: any[] = [
    { Title: 'I love it', Notification: 'Test Notification1', type: 'info' },
    { Title: 'Something else', Notification: 'Test Notification2', type: 'warning' },
    { Title: 'Alerting users to new messages', Notification: 'Test Notification3', type: 'alert' },
    { Title: 'I cant find something', Notification: 'Test Notification4', type: 'info' },
    { Title: 'Errors', Notification: 'Test Notification5', type: 'warning' },
    { Title: 'Alert', Notification: 'Test Notification6', type: 'alert' },
    { Title: 'Attention!', Notification: 'Test Notification7', type: 'success' }
  ];

  unreadNotificationsCount: number = 0;
  showCloseIcon: boolean[] = [];

  constructor() {
    this.notificationList.forEach(() => this.showCloseIcon.push(false));
  }

  removeNotification(index: number): void {
    this.notificationList.splice(index, 1);
    this.showCloseIcon.splice(index, 1);
  }

  getNotificationClass(type: string): string {
    switch (type) {
      case 'info':
        return 'info-notification';
      case 'warning':
        return 'warning-notification';
      case 'alert':
        return 'alert-notification';
      case 'success':
        return 'success-notification';
      default:
        return '';
    }
  }
}
