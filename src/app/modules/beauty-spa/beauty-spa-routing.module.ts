import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

import { BeautySpaListComponent } from './components/beauty-spa-list/beauty-spa-list.component';
import { BeautySpaDetailsComponent } from './components/beauty-spa-details/beauty-spa-details.component';

const routes: Routes =  [
  {
    path: '', component: BeautySpaListComponent
  },
  {
    path: 'beauty-spa-list', component: BeautySpaListComponent
  },
  {
    path: 'beauty-spa-details', component: BeautySpaDetailsComponent
  }
];

@NgModule({
  imports: [ RouterModule.forChild(routes)],
  exports: [ RouterModule ]
})

export class BeautySpaRoutingModule { }
