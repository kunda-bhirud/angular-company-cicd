import { Component } from '@angular/core';

@Component({
  selector: 'app-notifications',
  templateUrl: './notifications.component.html',
  styleUrls: ['./notifications.component.css']
})
export class NotificationsComponent {

//   notificationList: any[] = [

//     { Title: 'I love it', Notification: 'Test Notification1',type:'info' },
//     { Title: 'Something else', Notification: 'Test Notification2',type:'warning' },
//     { Title: 'Alerting users to new messages', Notification: 'Test Notification3',type:'alert' },
//     { Title: 'I cant find somthing', Notification: 'Test Notification4',type:'info' },
//     { Title: 'Errors', Notification: 'Test Notification5', type:'warning'},
//     { Title: 'Alert', Notification: 'Test Notification6',type:'alert' },
//     { Title: 'Attension!', Notification: 'Test Notification7',type:'success' }
//   ];
// unreadNotificationsCount: number = 0;
//   showCloseIcon: boolean[] = [];

//   constructor() {
//     this.notificationList.forEach(() => this.showCloseIcon.push(false));
//   }

//   removeNotification(index: number): void {
//     this.notificationList.splice(index, 1);
//     this.showCloseIcon.splice(index, 1);
//   }



notifications = [
  {
    user: 'Samantha',
    action: 'commented on the topic —',
    target: 'Social media ideas',
    project: 'Social media strategy',
    time: 'Just now',
    avatar: 'https://i.pravatar.cc/40?img=1'
  },
  {
    user: 'Amanda',
    action: 'added you to the project —',
    target: 'Content marketing strategy',
    project: 'Content marketing strategy',
    time: '5 mins ago',
    avatar: 'https://i.pravatar.cc/40?img=2'
  },
  {
    user: 'Danial',
    action: 'uploaded a file —',
    target: 'Homepage.png',
    project: 'Designing',
    time: '10 mins ago',
    avatar: 'https://i.pravatar.cc/40?img=3'
  },
  {
    user: 'Danial',
    action: 'uploaded a file —',
    target: 'banneraddesign.jpg',
    project: 'Designing',
    time: '24 mins ago',
    avatar: 'https://i.pravatar.cc/40?img=3'
  },
  {
    user: 'Samantha',
    action: 'approved the file —',
    target: 'Homepage.png',
    project: 'Designing',
    time: '5 hrs ago',
    avatar: 'https://i.pravatar.cc/40?img=1'
  },
  {
    user: 'Samantha',
    action: 'approved the file —',
    target: '13 ways to boost motivation at workplace.jpg',
    project: 'Content media strategy',
    time: '2 days ago',
    avatar: 'https://i.pravatar.cc/40?img=1'
  }
];

}
