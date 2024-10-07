import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { PlywoodHomeComponent } from './components/plywood-home/plywood-home.component';
import { PlywoodListComponent } from './components/plywood-list/plywood-list.component';

const routes: Routes =  [
  {
    path: '', component: PlywoodHomeComponent, pathMatch:'full'
  },
  {
    path: 'plywood-list/:specialization_id',
    component:PlywoodListComponent
  }
]
@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class PlywoodRoutingModule { 
  
}
