import { Component } from '@angular/core';

@Component({
  selector: 'app-navbar',
  templateUrl: './navbar.component.html',
  styleUrls: ['./navbar.component.css']
})
export class NavbarComponent {
  showNotificationMenu = false;
  notificationMessages: string[] = ['Notification 1', 'Notification 2', 'Notification 3'];

  toggleNotificationMenu() {
    this.showNotificationMenu = !this.showNotificationMenu;
  }
}

