import { Component } from '@angular/core';

@Component({
  selector: 'app-notifications',
  templateUrl: './notifications.component.html',
  styleUrls: ['./notifications.component.css']
})
export class NotificationsComponent {
  notificationList: any[] = [

    { Title: 'I love it', Notification: 'Test Notification1',type:'info' },
    { Title: 'Something else', Notification: 'Test Notification2',type:'warning' },
    { Title: 'Alerting users to new messages', Notification: 'Test Notification3',type:'alert' },
    { Title: 'I cant find somthing', Notification: 'Test Notification4',type:'info' },
    { Title: 'Errors', Notification: 'Test Notification5', type:'warning'},
    { Title: 'Alert', Notification: 'Test Notification6',type:'alert' },
    { Title: 'Attension!', Notification: 'Test Notification7',type:'success' }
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
}
