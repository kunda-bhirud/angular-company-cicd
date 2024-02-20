import { Component, OnInit, OnDestroy , Output, EventEmitter} from '@angular/core';
import { Router, NavigationEnd } from '@angular/router';
import { BreakpointObserver, Breakpoints } from '@angular/cdk/layout';
import { Subscription } from 'rxjs';
@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.css']
})
export class HomeComponent implements OnInit, OnDestroy {
  @Output() currentUrlEmitter: EventEmitter<string> = new EventEmitter<string>();
  
  navbarTitle: string = '';
  isMobile: boolean = false;
  private mobileQuerySubscription: Subscription;

  constructor(private router: Router, private breakpointObserver: BreakpointObserver) {
    this.mobileQuerySubscription = new Subscription();
  }

  ngOnInit(): void {
    this.mobileQuerySubscription = this.breakpointObserver.observe(Breakpoints.Handset).subscribe(result => {
      this.isMobile = result.matches;
      if (this.isMobile) {
        this.router.events.subscribe((event) => {
          if (event instanceof NavigationEnd) {
            this.updateNavbarTitle();
          }
        });
      }
    });
  }

  ngOnDestroy(): void {
    this.mobileQuerySubscription.unsubscribe();
  }

  updateNavbarTitle(): void {
    const currentUrl = this.router.url;
    console.log(currentUrl)
    switch (currentUrl) {
      case '/doctors':
        this.navbarTitle = 'Doctors';
        break;
      case '/restaurant':
        this.navbarTitle = 'Restaurant';
        break;
      default:
        this.navbarTitle = 'Home'; 
        break;
    }
  }
}
