import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { StudioHomeComponent } from './components/studio-home/studio-home.component';
import { StudioListComponent } from './components/studio-list/studio-list.component';
import { StudioDetailsComponent } from './components/studio-details/studio-details.component';

const routes: Routes = [

  {
    path: '', component: StudioHomeComponent, pathMatch:'full'
  },
  {
    path: 'studio-home', component: StudioHomeComponent
 },
 {
  path: 'studio-list/:specialization_id',
  component: StudioListComponent
},
{
  path: 'studio-details/:id', 
  component: StudioDetailsComponent
}
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class StudioRoutingModule { }
