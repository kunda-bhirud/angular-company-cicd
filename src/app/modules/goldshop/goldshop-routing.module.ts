import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { GoldshopDetailsComponent } from './components/goldshop-details/goldshop-details.component';
import { GoldshopHomeComponent } from './components/goldshop-home/goldshop-home.component';
import { GoldshopListComponent } from './components/goldshop-list/goldshop-list.component';

const routes: Routes = [
  {
    path: '', component: GoldshopHomeComponent, pathMatch:'full'
  },
  {
    path: 'goldshop-home', component: GoldshopHomeComponent
 },
  { path: 'goldshop-list/:specialization_id', component: GoldshopListComponent},

{
  path: 'goldshop-details', 
  component: GoldshopDetailsComponent
}
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class GoldshopRoutingModule { }
