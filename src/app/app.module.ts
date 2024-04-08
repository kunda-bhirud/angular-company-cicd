import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { HttpClientModule } from '@angular/common/http';
import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { FooterComponent } from './layout/footer/footer.component';
import { HeaderComponent } from './layout/header/header.component';
import { MainSectionComponent } from './layout/mainBody/main-section.component';
import { AddBusinessComponent } from './shared/components/add-business/add-business.component';
import { UserProfileComponent } from './shared/components/user-profile/user-profile.component';
import { NewsComponent } from './shared/components/news/news.component';
import { NotificationsComponent } from './shared/components/notifications/notifications.component';
import { SearchComponent } from './shared/components/search/search.component';
import { AdvertisementComponent } from './shared/components/advertisement/advertisement.component';
import { HomeComponent } from './shared/components/home/home.component';

import { DoctorsRoutingModule } from './modules/doctor/doctors-routing.module';
import { ViewProfileComponent } from './shared/components/user-profile/view-profile/view-profile.component';
// import { DoctorCategoryService } from './modules/doctor/modules/doctor/services/doctor-category.service';

import { NotificationService } from './shared/components/notification.service';
import { RestaurantRoutingModule } from './modules/restaurant/restaurant-routing.module';
import { BeautySpaRoutingModule } from './modules/beauty-spa/beauty-spa-routing.module';
import { SalonRoutingModule } from './modules/salon/salon-routing.module';
// import { NotificationService } from './shared/components/notification.service';
// @NgModule({
//   declarations: [
//     AppComponent,
//     FooterComponent,
//     HeaderComponent,
//     MainSectionComponent,
//     AddBusinessComponent,
//     UserProfileComponent,
//     NewsComponent,
//     NotificationsComponent,
//     SearchComponent,
//     AdvertisementComponent,
//     HomeComponent,
//     ViewProfileComponent,
//   ],
//   imports: [
//     BrowserModule,
//     AppRoutingModule,
//     FormsModule,
//     CommonModule,
//     HttpClientModule,
//     DoctorsRoutingModule
//   ],
//   providers: [],
//   bootstrap: [AppComponent]
// })


@NgModule({
  declarations: [
    AppComponent,
    FooterComponent,
    HeaderComponent,
    MainSectionComponent,
    AddBusinessComponent,
    UserProfileComponent,
    NewsComponent,
    NotificationsComponent,
    SearchComponent,
    AdvertisementComponent,
    HomeComponent,
    ViewProfileComponent,
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    FormsModule,
    CommonModule,
    HttpClientModule,
    DoctorsRoutingModule,
    RestaurantRoutingModule,
    BeautySpaRoutingModule,
    SalonRoutingModule
    
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }



