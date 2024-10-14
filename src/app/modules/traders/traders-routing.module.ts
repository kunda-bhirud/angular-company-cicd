import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { TradersHomeComponent } from './components/traders-home/traders-home.component';
import { TradersListComponent } from './components/traders-list/traders-list.component';
import { TradersDetailsComponent } from './components/traders-details/traders-details.component';
const routes: Routes =  [
  {
    path: '', component:TradersHomeComponent, pathMatch:'full'
  },
  {
    path: 'traders-home', component:TradersHomeComponent
 },
 {
  path: 'traders-list/:specialization_id',
  component: TradersListComponent
},
{
  path: 'traders-details/:specialization_id', 
  component: TradersDetailsComponent
}

];
@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class TradersRoutingModule { }
