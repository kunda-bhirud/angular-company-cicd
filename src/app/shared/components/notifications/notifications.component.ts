// import { Component } from '@angular/core';

// @Component({
//   selector: 'app-notifications',
//   templateUrl: './notifications.component.html',
//   styleUrls: ['./notifications.component.css']
// })
// export class NotificationsComponent {
//   notificationList : any[] = [
//     {
//       Title: 'I love it!',
//       Notification: 'Test Notification1',
    
//     },
//     {
//       Title: 'Something else',
//       Notification: 'Test Notification2',
    
//     },
//     {
//       Title: 'Alerting users to new messages',
//       Notification: 'Test Notification3',

//     },
//     {
//       Title: 'I cant find somthing',
//       Notification: 'Test Notification4',
//     },
//     {
//       Title: 'Errors',
//       Notification: 'Test Notification5',
//     },
//     {
//       Title: 'Alert!',
//       Notification: 'Test Notification6',
//     },
//     {
//       Title: 'Attension!',
//       Notification: 'Test Notification7',
//     }

// ];
// }


import { Component } from '@angular/core';

@Component({
  selector: 'app-notifications',
  templateUrl: './notifications.component.html',
  styleUrls: ['./notifications.component.css']
})
export class NotificationsComponent {
  notificationList: any[] = [
    { Title: 'I love it!', Notification: 'Test Notification1' },
    { Title: 'Something else', Notification: 'Test Notification2' },
    { Title: 'Alerting users to new messages', Notification: 'Test Notification3' },
    { Title: 'I cant find somthing', Notification: 'Test Notification4' },
    { Title: 'Errors', Notification: 'Test Notification5' },
    { Title: 'Alert!', Notification: 'Test Notification6' },
    { Title: 'Attension!', Notification: 'Test Notification7' }
  ];

  showCloseIcon: boolean[] = [];

  constructor() {
    this.notificationList.forEach(() => this.showCloseIcon.push(false));
  }

  removeNotification(index: number): void {
    this.notificationList.splice(index, 1);
    this.showCloseIcon.splice(index, 1);
  }
}
