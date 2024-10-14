import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { SanitaryHomeComponent } from './components/sanitary-home/sanitary-home.component';
import { SanitaryListComponent } from './components/sanitary-list/sanitary-list.component';
import { SanitaryDetailsComponent } from './components/sanitary-details/sanitary-details.component';

const routes: Routes = [
  {
    path: '', component: SanitaryHomeComponent, pathMatch:'full'
  },
  {
    path: 'sanitary-home', component: SanitaryHomeComponent
 },
 {
  path: 'sanitary-list/:specialization_id',
  component: SanitaryListComponent
},
{
  path: 'sanitary-details/:id', 
  component:SanitaryDetailsComponent
}
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class SanitaryRoutingModule { }
