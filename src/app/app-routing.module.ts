import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { AddBusinessComponent } from './shared/components/add-business/add-business.component';
import { UserProfileComponent } from './shared/components/user-profile/user-profile.component';
import { NewsComponent } from './shared/components/news/news.component';
import { SignUpComponent } from './shared/components/sign-up/sign-up.component';
import { NotificationsComponent } from './shared/components/notifications/notifications.component';
import { HomeComponent } from './shared/components/home/home.component';
import { ViewProfileComponent } from './shared/components/user-profile/view-profile/view-profile.component';
import { BusinessSelectionComponent } from './shared/components/business-selection/business-selection.component';
import { RestaurantRegistrationComponent } from './shared/components/restaurant-registration/restaurant-registration.component';
import { BeautySpaRegistrationComponent } from './shared/components/beauty-spa-registration/beauty-spa-registration.component';
import { SalonRegistrationComponent } from './shared/components/salon-registration/salon-registration.component';
import { StainlessSteelModule } from './modules/stainless-steel/stainless-steel.module';
import { LoginPageComponent } from './shared/components/login-page/login-page.component';


const routes: Routes = [
  {
    path: 'doctors',
    loadChildren: () => import('./modules/doctor/doctors.module').then(m => m.DoctorsModule)
  },
  {
    path: 'restaurant',
    loadChildren: () => import('./modules/restaurant/restaurant.module').then(m => m.RestaurantModule)
  },
  {
    path: 'beauty-spa',
    loadChildren: () => import('./modules/beauty-spa/beauty-spa.module').then(m => m.BeautySpaModule)
  },
  {
    path: 'salon',
    loadChildren: () => import('./modules/salon/salon.module').then(m => m.SalonModule)
  },
  {
  path: 'electrical',
    loadChildren: () => import('./modules/electrical/electrical.module').then(m => m.ElectricalModule)
  },
  {
  path: 'school',
  loadChildren: () => import('./modules/school/school.module').then(m => m.SchoolModule)
}, 
 {
  path: 'studio',
  loadChildren: () => import('./modules/studio/studio.module').then(m => m.StudioModule)
  },
  {
    path: 'plywood',
    loadChildren: () => import('./modules/plywood/plywood.module').then(m => m.PlywoodModule)
  },
  {
    path: 'hotel',
    loadChildren: () => import('./modules/hotel/hotel.module').then(m => m.HotelModule)
  },
  {
    path: 'stainless-steel',
    loadChildren: () => import('./modules/stainless-steel/stainless-steel.module').then(m => m.StainlessSteelModule)
  },
  {
    path: 'paint',
    loadChildren: () => import('./modules/paint/paint.module').then(m => m.PaintModule )
  },
    {
    path: 'traders',
    loadChildren: () => import('./modules/traders/traders.module').then(m => m.TradersModule)
  },
   { path: 'sanitary',
    loadChildren: () => import('./modules/sanitary/sanitary.module').then(m => m.SanitaryModule)
  },
  {
    path: 'furniture',
    loadChildren: () => import('./modules/furniture/furniture.module').then(m => m.FurnitureModule)
  },
  {
    path: 'goldshop',
    loadChildren: () => import('./modules/goldshop/goldshop.module').then(m => m.GoldshopModule)
  },
  {
    path: 'bike-services',
    loadChildren: () => import('./modules/bike-services/bike-services.module').then(m => m.BikeServicesModule)
  },
  {
    path: 'carservices',
    loadChildren: () => import('./modules/carservices/carservices.module').then(m => m.CarservicesModule)
  },

  {
    path: 'gym',
    loadChildren: () => import('./modules/gym/gym.module').then(m => m.GymModule)
  },
  {
    path: 'chartered-accountant',
    loadChildren: () => import('./modules/chartered-accountant/chartered-accountant.module').then(m => m.CharteredAccountantModule)
  },
  {
    path: 'wedding',
    loadChildren: () => import('./modules/wedding/wedding.module').then(m => m.WeddingModule)
  },
  {
    path: 'courierService',
    loadChildren: () => import('./modules/courier-service/courier-service.module').then(m => m.CourierServiceModule)
  },
  {
    path: 'driving-school',
    loadChildren: () => import('./modules/driving-school/driving-school.module').then(m => m.DrivingSchoolModule)
  },
   {
    path: 'sports',
    loadChildren: () => import('./modules/sports/sports.module').then(m => m.SportsModule)
  },


  {
    path: 'add-business',
    component: AddBusinessComponent
  },
  { 
    path: 'business-selection', component: BusinessSelectionComponent 
  },
  {
    path: 'restaurant-registration',
    component: RestaurantRegistrationComponent
  },
  {
    path: 'beautySpa-registration',
    component: BeautySpaRegistrationComponent
  },
  {
    path: 'salon-registration',
    component: SalonRegistrationComponent
  },
  {
    path: 'userProfile',
    component: UserProfileComponent
  },
  {
    path: 'view-profile',
    component: ViewProfileComponent
  },
  {
    path: 'news',
    component: NewsComponent
  },
  {
    path: 'sign-up',
    component: SignUpComponent
  },

  {
    path: 'notifications',
    component: NotificationsComponent
  },
  {
    path: 'login',
    component: LoginPageComponent
  },
  {
    path: '',
    component: HomeComponent
  }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
