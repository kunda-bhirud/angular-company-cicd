import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { FormsModule } from '@angular/forms';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { TapbarComponent } from './Components/tapBarComponet/tapBar.component';
import { HomeComponent } from './Components/homeComponent/home.component';
import { NewsComponent } from './Components/newsComponent/news.component';
import { UserProfileComponent } from './Components/userProfileComponent/userProfile.component';
import { NavComponent } from './Components/topNavigationCompnent/nav.component';
import { NotifyComponent } from './Components/notificationComponent/notify.component';
import { SearchComponent } from './Components/searchBarComponet/search.component';

@NgModule({
  declarations: [
    AppComponent,
    TapbarComponent,
    HomeComponent,
    NewsComponent,
    UserProfileComponent,
    NavComponent,
    NotifyComponent,
    SearchComponent,
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    FormsModule
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
