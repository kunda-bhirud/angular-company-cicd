import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

import { BeautySpaListComponent } from './components/beauty-spa-list/beauty-spa-list.component';
import { BeautySpaDetailsComponent } from './components/beauty-spa-details/beauty-spa-details.component';
import { BeautySpaHomeComponent } from './components/beauty-spa-home/beauty-spa-home.component';


const routes: Routes =  [
  {
    path: '', component: BeautySpaHomeComponent, pathMatch:'full'
  },
  {
    path: 'beauty-spa-home', component: BeautySpaHomeComponent 
 },
 {
  path: 'beauty-spa-list/:specializationId',
  component: BeautySpaListComponent
},
{
  path: 'beauty-spa-details/:id',
  component: BeautySpaDetailsComponent
}];

@NgModule({
  imports: [ RouterModule.forChild(routes)],
  exports: [ RouterModule ]
})

export class BeautySpaRoutingModule { }
