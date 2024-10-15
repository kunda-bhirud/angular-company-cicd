import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { StainlessSteelHomeComponent } from './components/stainless-steel-home/stainless-steel-home.component';
import { StainlessSteelListComponent } from './components/stainless-steel-list/stainless-steel-list.component';
import { StainlessSteelDetailsComponent } from './components/stainless-steel-details/stainless-steel-details.component';

const routes: Routes = [
  {
    path: '', component: StainlessSteelHomeComponent, pathMatch: 'full'
  },
  {
    path: 'stainless-steel-home', component: StainlessSteelHomeComponent
  },
  {
    path: 'stainless-steel-list/:specialization_id',
    component: StainlessSteelListComponent
  },
  { 
    path: 'stainless-steel-details/:id', 
    component: StainlessSteelDetailsComponent
  }
];


@NgModule({     
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class StainlessSteelRoutingModule { }
