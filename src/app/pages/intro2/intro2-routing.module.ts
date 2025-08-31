
import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { Intro2Component } from './intro2.component';

const routes: Routes = [
  {
    path: '',
    component: Intro2Component
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class Intro2RoutingModule { }
