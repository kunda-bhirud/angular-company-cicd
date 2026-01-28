import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import {  ReactiveFormsModule } from '@angular/forms';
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
import { SignUpComponent } from './shared/components/sign-up/sign-up.component';
import { NotificationsComponent } from './shared/components/notifications/notifications.component';
import { SearchComponent } from './shared/components/search/search.component';
import { TapbarComponent } from './Components/tapBarComponet/tapBar.component';
import { AdvertisementComponent } from './shared/components/advertisement/advertisement.component';
import { HomeComponent } from './shared/components/home/home.component';
import { DoctorsRoutingModule } from './modules/doctor/doctors-routing.module';
import { ViewProfileComponent } from './shared/components/user-profile/view-profile/view-profile.component';
import { RestaurantRoutingModule } from './modules/restaurant/restaurant-routing.module';
import { BeautySpaRoutingModule } from './modules/beauty-spa/beauty-spa-routing.module';
import { SalonRoutingModule } from './modules/salon/salon-routing.module';
import { MatStepperModule } from '@angular/material/stepper';
import { MatInputModule } from '@angular/material/input';
import { MatFormFieldModule } from '@angular/material/form-field';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { MatPaginatorModule } from '@angular/material/paginator';
import { NgxPaginationModule } from 'ngx-pagination';
import { MatOptionModule } from '@angular/material/core';
import { MatSelectModule } from '@angular/material/select';
import { MatListModule } from '@angular/material/list';
import { MatRadioModule } from '@angular/material/radio';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatSnackBarModule } from '@angular/material/snack-bar';
import { MatDialogModule } from '@angular/material/dialog';

import { BusinessSelectionComponent } from './shared/components/business-selection/business-selection.component';

import { ElectricalRoutingModule } from './modules/electrical/electrical-routing.module';
import { SchoolRoutingModule } from './modules/school/school-routing.module';
import { StudioRoutingModule } from './modules/studio/studio-routing.module';
import { HotelRoutingModule } from './modules/hotel/hotel-routing.module';
import { PlywoodRoutingModule } from './modules/plywood/plywood-routing.module';
import { StainlessSteelRoutingModule } from './modules/stainless-steel/stainless-steel-routing.module';
import { PaintRoutingModule } from './modules/paint/paint-routing.module';



import { TradersRoutingModule } from './modules/traders/traders-routing.module';
import { SanitaryRoutingModule } from './modules/sanitary/sanitary-routing.module';
import { FurnitureRoutingModule } from './modules/furniture/furniture-routing.module';
import { BikeServicesRoutingModule } from './modules/bike-services/bike-services-routing.module';
import { CarservicesRoutingModule } from './modules/carservices/carservices-routing.module';
import { GymRoutingModule } from './modules/gym/gym-routing.module';
import { GoldshopModule } from './modules/goldshop/goldshop.module';
import { GoldshopRoutingModule } from './modules/goldshop/goldshop-routing.module';

import { CourierServiceModule } from './modules/courier-service/courier-service.module';
import { CharteredAccountantRoutingModule } from './modules/chartered-accountant/chartered-accountant-routing.module';
import { CourierServiceRoutingModule } from './modules/courier-service/courier-service-routing.module';
import { DrivingSchoolRoutingModule } from './modules/driving-school/driving-school-routing.module';
import { WeddingRoutingModule } from './modules/wedding/wedding-routing.module';
import { FormsModule } from '@angular/forms'
import { SportsModule } from './modules/sports/sports.module';
import { SportsRoutingModule } from './modules/sports/sports-routing.module';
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
    BusinessSelectionComponent,
    TapbarComponent,
    

  ],
  imports: [    
    BrowserModule,
    AppRoutingModule,
    FormsModule,
    CommonModule,
    ReactiveFormsModule,
    HttpClientModule,
    DoctorsRoutingModule,
    RestaurantRoutingModule,
    BeautySpaRoutingModule,
    SalonRoutingModule,
    MatStepperModule,
    MatInputModule,
    MatOptionModule,
    MatSelectModule,
    MatFormFieldModule,
    BrowserAnimationsModule,
    MatPaginatorModule,
    NgxPaginationModule,
    MatListModule,
    MatRadioModule, 
    MatProgressSpinnerModule,
    MatSnackBarModule,
    MatDialogModule, // Ensure MatDialogModule is imported
    ElectricalRoutingModule,SchoolRoutingModule,
    StudioRoutingModule,
    HotelRoutingModule,
    PlywoodRoutingModule,
    StainlessSteelRoutingModule,
    PaintRoutingModule,
    TradersRoutingModule,
    SanitaryRoutingModule,
    FurnitureRoutingModule,
    BikeServicesRoutingModule,
    CarservicesRoutingModule,
    GymRoutingModule,
    GoldshopRoutingModule,
    CharteredAccountantRoutingModule,
    CourierServiceRoutingModule,
    BikeServicesRoutingModule,
    DrivingSchoolRoutingModule,
    WeddingRoutingModule,
    SignUpComponent,
    FormsModule,
    SportsModule,
    SportsRoutingModule,
    SchoolRoutingModule
   
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
 