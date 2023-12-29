import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { TapbarComponent } from './Components/tapBarComponet/tapBar.component';
import { HomeComponent } from './Components/homeComponent/home.component';
import { NewsComponent } from './Components/newsComponent/news.component';
import { NotifyComponent } from './Components/notificationComponent/notify.component';
import { UserProfileComponent } from './Components/userProfileComponent/userProfile.component';

const routes: Routes = [
  { path: 'home', component: HomeComponent },
  { path: 'news', component: NewsComponent },
  { path: 'footer', component: TapbarComponent },
  { path: 'notify', component: NotifyComponent },
  { path: 'profile', component: UserProfileComponent },
  { path: '', redirectTo: '/home', pathMatch: 'full' },
  { path: '**', redirectTo: '/home' },
];


@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
