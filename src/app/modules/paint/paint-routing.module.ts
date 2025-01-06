import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { PaintHomeComponent } from './Components/paint-home/paint-home.component';
import { PaintListComponent } from './Components/paint-list/paint-list.component';
import { PaintDetailsComponent } from './Components/paint-details/paint-details.component';

const routes: Routes = [{
  path: '', component: PaintHomeComponent, pathMatch:'full'
},
{
  path: 'paint-home', component: PaintHomeComponent 
},
{
path: 'paint-list/:specialization_id',
component: PaintListComponent
},
{
path: 'paint-details', 
component: PaintDetailsComponent
},
{ 
  path: 'payment', component: PaintDetailsComponent 
}
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class PaintRoutingModule { }
