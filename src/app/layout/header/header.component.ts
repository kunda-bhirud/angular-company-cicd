import { Component, HostListener, Input, OnInit } from '@angular/core';
import { NotificationService } from 'src/app/shared/components/notification.service';
import { Router } from '@angular/router';
@Component({
  selector: 'app-header',
  templateUrl: './header.component.html',
  styleUrls: ['./header.component.css']
})
export class HeaderComponent implements OnInit {
  isSearchVisible: boolean = false;
  isFixed: boolean = false;

  @HostListener('window:scroll', [])
  onWindowScroll() {
    this.isFixed = window.pageYOffset > 100;
  }
    openSearch() {
        this.isSearchVisible = !this.isSearchVisible;
    }
    closeSearch() {
      this.isSearchVisible = false;
  }
  notificationCount: number = 0;
  @Input() currentUrl: string = '';
  toggleSidebar: any;
  ount: number = 0;
  fullName: string = '';
  constructor(private notificationService: NotificationService) { }
  ngOnInit(): void {
    this.notificationService.notificationCount$.subscribe(count => {
      this.notificationCount = count;
    });
    this.fullName = 'John Doe';
  }
  notificationClicked() {
     this.notificationService.clearNotifications();
  }

}