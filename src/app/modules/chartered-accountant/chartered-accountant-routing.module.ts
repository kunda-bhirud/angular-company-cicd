import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { CharteredAccountantHomeComponent } from './components/chartered-accountant-home/chartered-accountant-home.component';
import { CharteredAccountantListComponent } from './components/chartered-accountant-list/chartered-accountant-list.component';
import { CharteredAccountantDetailsComponent } from './components/chartered-accountant-details/chartered-accountant-details.component';

const routes: Routes = [
  {
    path: '', 
    component: CharteredAccountantHomeComponent, 
    pathMatch: 'full'
  },
  {
    path: 'chartered-accountant-home', 
    component: CharteredAccountantHomeComponent
  },
  {
    path: 'chartered-accountant-list/:specializationId', 
    component: CharteredAccountantListComponent
  },
  {
    path: 'chartered-accountant-details', 
    component: CharteredAccountantDetailsComponent
  }
  
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class CharteredAccountantRoutingModule { }
