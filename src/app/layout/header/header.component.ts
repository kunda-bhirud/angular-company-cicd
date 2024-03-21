
import { Component, OnInit } from '@angular/core';
import { NotificationService } from 'src/app/shared/components/notification.service';

@Component({
  selector: 'app-header',
  templateUrl: './header.component.html',
  styleUrls: ['./header.component.css']
})
export class HeaderComponent implements OnInit {
  notificationC  @Input() currentUrl: string = '';
  @Input() currentUrl: string = '';

  toggleSidebar: any;
  ount: number = 0;

  constructor(private notificationService: NotificationService) { }

  ngOnInit(): void {
    this.notificationService.notificationCount$.subscribe(count => {
      this.notificationCount = count;
    });
  }
  notificationClicked() {
     this.notificationService.clearNotifications();
  }
}


